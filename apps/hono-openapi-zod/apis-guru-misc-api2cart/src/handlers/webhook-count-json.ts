import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const webhookCountJsonHandler = new Hono().get(
  '/webhook.count.json',
  describeRoute({
    description: 'Count registered webhooks on the store.',
    operationId: 'WebhookCount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ webhook_count: z.int().exactOptional() }).exactOptional(),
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
      entity: z.string().exactOptional(),
      action: z.string().exactOptional(),
      active: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
