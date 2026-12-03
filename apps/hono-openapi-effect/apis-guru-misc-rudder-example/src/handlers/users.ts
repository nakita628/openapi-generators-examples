import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  action: Schema.Literal('listUsers').annotate({
                    description: 'The id of the action',
                  }),
                  data: Schema.Array(ValidatedUserSchema),
                  result: Schema.Literals(['success', 'error']).annotate({
                    description: 'Result of the request',
                  }),
                }),
              ),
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
