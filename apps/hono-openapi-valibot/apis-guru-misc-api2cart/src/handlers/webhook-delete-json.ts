import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const webhookDeleteJsonHandler = new Hono().delete(
  '/webhook.delete.json',
  describeRoute({
    description: 'Delete registered webhook on the store.',
    operationId: 'WebhookDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ deleted: v.string() })),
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
  validator('query', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
