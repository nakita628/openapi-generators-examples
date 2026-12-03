import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(CreateDocumentResultSchema) } },
      },
      '480': {
        description: 'DocumentAlreadyExists',
        content: { 'application/json': { schema: resolver(DocumentAlreadyExistsSchema) } },
      },
      '481': {
        description: 'MaxDocumentSizeExceeded',
        content: { 'application/json': { schema: resolver(MaxDocumentSizeExceededSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '483': {
        description: 'InvalidDocumentContent',
        content: { 'application/json': { schema: resolver(InvalidDocumentContentSchema) } },
      },
      '484': {
        description: 'DocumentLimitExceeded',
        content: { 'application/json': { schema: resolver(DocumentLimitExceededSchema) } },
      },
      '485': {
        description: 'InvalidDocumentSchemaVersion',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchemaVersionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.CreateDocument'),
    }),
  ),
  validator('json', CreateDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
