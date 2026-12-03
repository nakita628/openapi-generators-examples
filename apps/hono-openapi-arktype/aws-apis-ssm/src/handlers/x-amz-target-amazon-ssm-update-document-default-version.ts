import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateDocumentDefaultVersion'",
    }),
  ),
  validator('json', UpdateDocumentDefaultVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
