import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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

export const xAmzTargetAmazonSsmUpdateDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateDocument',
  describeRoute({
    operationId: 'UpdateDocument',
    description: 'Updates one or more values for an SSM document.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateDocumentResultSchema)),
          },
        },
      },
      '480': {
        description: 'MaxDocumentSizeExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MaxDocumentSizeExceededSchema)),
          },
        },
      },
      '481': {
        description: 'DocumentVersionLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DocumentVersionLimitExceededSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '483': {
        description: 'DuplicateDocumentContent',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateDocumentContentSchema)),
          },
        },
      },
      '484': {
        description: 'DuplicateDocumentVersionName',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateDocumentVersionNameSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidDocumentContent',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentContentSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidDocumentVersion',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentVersionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidDocumentSchemaVersion',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentSchemaVersionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidDocument',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidDocumentOperation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentOperationSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AmazonSSM.UpdateDocument'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
