import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const webhookUpdateJsonHandler = new Hono().put(
  '/webhook.update.json',
  describeRoute({
    description: 'Update Webhooks parameters.',
    operationId: 'WebhookUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['webhook'],
  }),
  validator(
    'query',
    z.object({
      id: z.string(),
      callback: z.string().exactOptional(),
      label: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      active: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
