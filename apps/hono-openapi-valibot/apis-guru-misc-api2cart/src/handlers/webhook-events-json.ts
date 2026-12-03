import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({
                      events: v.array(
                        v.partial(
                          v.object({
                            action: v.string(),
                            entity: v.string(),
                            webhook_name: v.string(),
                          }),
                        ),
                      ),
                    }),
                  ),
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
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
