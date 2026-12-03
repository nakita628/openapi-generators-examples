import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                action: v.pipe(v.literal('listUsers'), v.description('The id of the action')),
                data: v.array(ValidatedUserSchema),
                result: v.pipe(
                  v.picklist(['success', 'error']),
                  v.description('Result of the request'),
                ),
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
