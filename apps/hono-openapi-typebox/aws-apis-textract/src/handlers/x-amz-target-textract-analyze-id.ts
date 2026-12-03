import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  InvalidS3ObjectExceptionSchema,
  UnsupportedDocumentExceptionSchema,
  DocumentTooLargeExceptionSchema,
  BadDocumentExceptionSchema,
  AccessDeniedExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  AnalyzeIDResponseSchema,
  AnalyzeIDRequestSchema,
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

export const xAmzTargetTextractAnalyzeIdHandler = new Hono().post(
  '/#X-Amz-Target=Textract.AnalyzeID',
  describeRoute({
    operationId: 'AnalyzeID',
    description:
      "Analyzes identity documents for relevant information. This information is extracted and returned as <code>IdentityDocumentFields</code>, which records both the normalized field and value of the extracted text. Unlike other Amazon Textract operations, <code>AnalyzeID</code> doesn't return any Geometry data.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AnalyzeIDResponseSchema)) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidS3ObjectException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidS3ObjectExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'UnsupportedDocumentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedDocumentExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DocumentTooLargeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DocumentTooLargeExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'BadDocumentException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BadDocumentExceptionSchema)) },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '486': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ProvisionedThroughputExceededExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '488': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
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
        'x-amz-target': Type.Literal('Textract.AnalyzeID'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(AnalyzeIDRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
