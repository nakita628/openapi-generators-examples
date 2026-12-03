import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.CreateDocument'),
    }),
  ),
  validator('json', CreateDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
