import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                action: z
                  .literal('listChangeRequests')
                  .meta({ description: 'The id of the action' }),
                data: z.object({ rules: z.array(ChangeRequestSchema) }),
                result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
