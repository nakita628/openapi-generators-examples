import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  ServiceErrorSchema,
  StoredValueBalanceMergeRequestSchema,
  StoredValueBalanceMergeResponseSchema,
} from '../components'

export const mergeBalanceHandler = new Hono().post(
  '/mergeBalance',
  describeRoute({
    tags: ['General'],
    summary: 'Merge the balance of two cards.',
    description:
      'Increases the balance of the paymentmethod by the full amount left on the source paymentmethod',
    operationId: 'post-mergeBalance',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': { schema: resolver(StoredValueBalanceMergeResponseSchema) },
        },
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
  validator('json', StoredValueBalanceMergeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
