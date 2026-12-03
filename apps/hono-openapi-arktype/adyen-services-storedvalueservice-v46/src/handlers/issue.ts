import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  ServiceErrorSchema,
  StoredValueIssueRequestSchema,
  StoredValueIssueResponseSchema,
} from '../components'

export const issueHandler = new Hono().post(
  '/issue',
  describeRoute({
    tags: ['General'],
    summary: 'Issues a new card.',
    description: 'Issues a new card of the given payment method.',
    operationId: 'post-issue',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: { 'application/json': { schema: resolver(StoredValueIssueResponseSchema) } },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
    },
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', StoredValueIssueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
