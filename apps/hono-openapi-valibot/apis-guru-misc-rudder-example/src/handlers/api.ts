import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                action: v.pipe(
                  v.literal('listChangeRequests'),
                  v.description('The id of the action'),
                ),
                data: v.object({ rules: v.array(ChangeRequestSchema) }),
                result: v.pipe(
                  v.picklist(['success', 'error']),
                  v.description('Result of the request'),
                ),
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
