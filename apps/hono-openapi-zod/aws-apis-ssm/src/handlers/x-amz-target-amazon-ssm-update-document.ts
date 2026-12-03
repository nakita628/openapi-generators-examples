import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(UpdateDocumentResultSchema) } },
      },
      '480': {
        description: 'MaxDocumentSizeExceeded',
        content: { 'application/json': { schema: resolver(MaxDocumentSizeExceededSchema) } },
      },
      '481': {
        description: 'DocumentVersionLimitExceeded',
        content: { 'application/json': { schema: resolver(DocumentVersionLimitExceededSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '483': {
        description: 'DuplicateDocumentContent',
        content: { 'application/json': { schema: resolver(DuplicateDocumentContentSchema) } },
      },
      '484': {
        description: 'DuplicateDocumentVersionName',
        content: { 'application/json': { schema: resolver(DuplicateDocumentVersionNameSchema) } },
      },
      '485': {
        description: 'InvalidDocumentContent',
        content: { 'application/json': { schema: resolver(InvalidDocumentContentSchema) } },
      },
      '486': {
        description: 'InvalidDocumentVersion',
        content: { 'application/json': { schema: resolver(InvalidDocumentVersionSchema) } },
      },
      '487': {
        description: 'InvalidDocumentSchemaVersion',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchemaVersionSchema) } },
      },
      '488': {
        description: 'InvalidDocument',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchema) } },
      },
      '489': {
        description: 'InvalidDocumentOperation',
        content: { 'application/json': { schema: resolver(InvalidDocumentOperationSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.UpdateDocument'),
    }),
  ),
  validator('json', UpdateDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
