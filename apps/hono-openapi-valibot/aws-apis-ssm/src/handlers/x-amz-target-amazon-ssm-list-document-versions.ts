import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidNextTokenSchema,
  ListDocumentVersionsResultSchema,
  ListDocumentVersionsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListDocumentVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListDocumentVersions',
  describeRoute({
    operationId: 'ListDocumentVersions',
    description: 'List all versions for a document.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDocumentVersionsResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
      '482': {
        description: 'InvalidDocument',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonSSM.ListDocumentVersions'),
    }),
  ),
  validator('json', ListDocumentVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
