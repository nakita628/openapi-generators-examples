import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  CreateDocumentResultSchema,
  CreateDocumentRequestSchema,
  DocumentAlreadyExistsSchema,
  MaxDocumentSizeExceededSchema,
  InvalidDocumentContentSchema,
  DocumentLimitExceededSchema,
  InvalidDocumentSchemaVersionSchema,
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

export const xAmzTargetAmazonSsmCreateDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateDocument',
  describeRoute({
    operationId: 'CreateDocument',
    description:
      'Creates a Amazon Web Services Systems Manager (SSM document). An SSM document defines the actions that Systems Manager performs on your managed nodes. For more information about SSM documents, including information about supported schemas, features, and syntax, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-ssm-docs.html">Amazon Web Services Systems Manager Documents</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CreateDocumentResultSchema)) },
        },
      },
      '480': {
        description: 'DocumentAlreadyExists',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DocumentAlreadyExistsSchema)) },
        },
      },
      '481': {
        description: 'MaxDocumentSizeExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaxDocumentSizeExceededSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '483': {
        description: 'InvalidDocumentContent',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDocumentContentSchema)),
          },
        },
      },
      '484': {
        description: 'DocumentLimitExceeded',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DocumentLimitExceededSchema)) },
        },
      },
      '485': {
        description: 'InvalidDocumentSchemaVersion',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDocumentSchemaVersionSchema)),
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
        'x-amz-target': Type.Literal('AmazonSSM.CreateDocument'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
