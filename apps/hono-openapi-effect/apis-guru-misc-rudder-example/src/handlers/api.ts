import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  action: Schema.Literal('listChangeRequests').annotate({
                    description: 'The id of the action',
                  }),
                  data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
                  result: Schema.Literals(['success', 'error']).annotate({
                    description: 'Result of the request',
                  }),
                }),
              ),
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
