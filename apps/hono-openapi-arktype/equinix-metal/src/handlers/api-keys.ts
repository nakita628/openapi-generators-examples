import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema } from '../components'

export const apiKeysHandler = new Hono().delete(
  '/api-keys/:id',
  describeRoute({
    description: 'Deletes the API key.',
    operationId: 'deleteAPIKey',
    responses: {
      '204': { description: 'no content' },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'unauthorized',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'not found',
      },
    },
    summary: 'Delete the API key',
    tags: ['Authentication'],
  }),
  validator('param', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
