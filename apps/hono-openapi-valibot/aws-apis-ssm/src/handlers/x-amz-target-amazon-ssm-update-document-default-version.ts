import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  InvalidDocumentSchemaVersionSchema,
  UpdateDocumentDefaultVersionResultSchema,
  UpdateDocumentDefaultVersionRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmUpdateDocumentDefaultVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion',
  describeRoute({
    operationId: 'UpdateDocumentDefaultVersion',
    description:
      '<p>Set the default version of a document. </p> <note> <p>If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateDocumentDefaultVersionResultSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidDocument',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchema) } },
      },
      '482': {
        description: 'InvalidDocumentVersion',
        content: { 'application/json': { schema: resolver(InvalidDocumentVersionSchema) } },
      },
      '483': {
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
      'x-amz-target': v.literal('AmazonSSM.UpdateDocumentDefaultVersion'),
    }),
  ),
  validator('json', UpdateDocumentDefaultVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
