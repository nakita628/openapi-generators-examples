import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  MaxDocumentSizeExceededSchema,
  InvalidDocumentContentSchema,
  InvalidDocumentSchemaVersionSchema,
  InvalidDocumentOperationSchema,
  UpdateDocumentResultSchema,
  UpdateDocumentRequestSchema,
  DocumentVersionLimitExceededSchema,
  DuplicateDocumentContentSchema,
  DuplicateDocumentVersionNameSchema,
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

export const xAmzTargetAmazonSsmUpdateDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateDocument',
  describeRoute({
    operationId: 'UpdateDocument',
    description: 'Updates one or more values for an SSM document.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UpdateDocumentResultSchema)) },
        },
      },
      '480': {
        description: 'MaxDocumentSizeExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaxDocumentSizeExceededSchema)),
          },
        },
      },
      '481': {
        description: 'DocumentVersionLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DocumentVersionLimitExceededSchema)),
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
        description: 'DuplicateDocumentContent',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DuplicateDocumentContentSchema)),
          },
        },
      },
      '484': {
        description: 'DuplicateDocumentVersionName',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DuplicateDocumentVersionNameSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidDocumentContent',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDocumentContentSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidDocumentVersion',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDocumentVersionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidDocumentSchemaVersion',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDocumentSchemaVersionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidDocument',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidDocumentSchema)) },
        },
      },
      '489': {
        description: 'InvalidDocumentOperation',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDocumentOperationSchema)),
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
        'x-amz-target': Type.Literal('AmazonSSM.UpdateDocument'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
