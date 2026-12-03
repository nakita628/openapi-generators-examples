import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.ListDocumentVersions'",
    }),
  ),
  validator('json', ListDocumentVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
