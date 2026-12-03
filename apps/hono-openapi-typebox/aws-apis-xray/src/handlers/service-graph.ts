import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetServiceGraphResultSchema,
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

export const serviceGraphHandler = new Hono().post(
  '/ServiceGraph',
  describeRoute({
    operationId: 'GetServiceGraph',
    description:
      'Retrieves a document that describes services that process incoming requests, and downstream services that they call as a result. Root services process incoming requests and make calls to downstream services. Root services are applications that use the <a href="https://docs.aws.amazon.com/xray/index.html">Amazon Web Services X-Ray SDK</a>. Downstream services can be other applications, Amazon Web Services resources, HTTP web APIs, or SQL databases.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GetServiceGraphResultSchema)) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ThrottledException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottledExceptionSchema)) },
        },
      },
    },
  }),
  validator('query', toStandardSchemaV1(Type.Object({ NextToken: Type.Optional(Type.String()) }))),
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
        StartTime: Type.String({
          format: 'date-time',
          description: 'The start of the time frame for which to generate a graph.',
        }),
        EndTime: Type.String({
          format: 'date-time',
          description: 'The end of the timeframe for which to generate a graph.',
        }),
        GroupName: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 32,
            description: 'The name of a group based on which you want to generate a graph.',
          }),
        ),
        GroupARN: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 400,
            description:
              'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
          }),
        ),
        NextToken: Type.Optional(Type.String({ description: 'Pagination token.' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
