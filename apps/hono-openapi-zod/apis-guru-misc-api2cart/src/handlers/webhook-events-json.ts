import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const webhookEventsJsonHandler = new Hono().get(
  '/webhook.events.json',
  describeRoute({
    description: 'List all Webhooks that are available on this store.',
    operationId: 'WebhookEvents',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({
                    events: z
                      .array(
                        z.object({
                          action: z.string().exactOptional(),
                          entity: z.string().exactOptional(),
                          webhook_name: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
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
  (c) => { throw new Error('Not implemented') },
)
