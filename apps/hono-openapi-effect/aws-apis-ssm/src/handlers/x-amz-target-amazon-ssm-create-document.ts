import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateDocumentResultSchema)),
          },
        },
      },
      '480': {
        description: 'DocumentAlreadyExists',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DocumentAlreadyExistsSchema)),
          },
        },
      },
      '481': {
        description: 'MaxDocumentSizeExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MaxDocumentSizeExceededSchema)),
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
        description: 'InvalidDocumentContent',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentContentSchema)),
          },
        },
      },
      '484': {
        description: 'DocumentLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DocumentLimitExceededSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidDocumentSchemaVersion',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentSchemaVersionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.CreateDocument'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
