import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  GetSampleDataResponseSchema,
  ArnSchema,
  TemplatedPathListSchema,
  HistoricalDataPathListSchema,
  FileFormatDescriptorSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const getSampleDataHandler = new Hono().post(
  '/GetSampleData',
  describeRoute({
    operationId: 'GetSampleData',
    description: 'Returns a selection of sample records from an Amazon S3 datasource.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GetSampleDataResponseSchema)) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        S3SourceConfig: Type.Optional(
          Type.Object(
            {
              RoleArn: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({ description: 'The Amazon Resource Name (ARN) of the role.' }),
                ]),
              ),
              TemplatedPathList: Type.Optional(
                Type.Intersect([
                  TemplatedPathListSchema,
                  Type.Any({
                    description: 'An array of strings containing the list of templated paths.',
                  }),
                ]),
              ),
              HistoricalDataPathList: Type.Optional(
                Type.Intersect([
                  HistoricalDataPathListSchema,
                  Type.Any({
                    description: 'An array of strings containing the historical set of data paths.',
                  }),
                ]),
              ),
              FileFormatDescriptor: Type.Optional(FileFormatDescriptorSchema),
            },
            { description: 'Contains information about the source configuration in Amazon S3.' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
