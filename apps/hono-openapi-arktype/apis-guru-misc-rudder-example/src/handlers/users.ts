import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { ValidatedUserSchema } from '../components'

export const usersHandler = new Hono().get(
  '/users',
  describeRoute({
    description: 'List all validated and unvalidated users',
    operationId: 'listUsers',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                action: type("'listUsers'").describe('The id of the action'),
                data: type(ValidatedUserSchema).array(),
                result: type("'success' | 'error'").describe('Result of the request'),
              }),
            ),
          },
        },
        description: 'List users',
      },
    },
    summary: 'List user',
    tags: ['🧩 Change requests'],
  }),
  (c) => { throw new Error('Not implemented') },
)
