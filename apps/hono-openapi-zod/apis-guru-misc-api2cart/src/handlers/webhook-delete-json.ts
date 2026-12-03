import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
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
  validator('query', z.object({ id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
