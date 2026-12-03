import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { ChangeRequestSchema } from '../components'

export const apiHandler = new Hono().get(
  '/api/changeRequests',
  describeRoute({
    description: 'List all change requests',
    operationId: 'listChangeRequests',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                action: type("'listChangeRequests'").describe('The id of the action'),
                data: type({ rules: type(ChangeRequestSchema).array() }),
                result: type("'success' | 'error'").describe('Result of the request'),
              }),
            ),
          },
        },
        description: 'Change requests information',
      },
    },
    summary: 'List all change requests',
    tags: ['🧩 Change requests'],
  }),
  (c) => { throw new Error('Not implemented') },
)
