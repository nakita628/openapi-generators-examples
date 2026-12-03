import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                action: z.literal('listUsers').meta({ description: 'The id of the action' }),
                data: z.array(ValidatedUserSchema),
                result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
