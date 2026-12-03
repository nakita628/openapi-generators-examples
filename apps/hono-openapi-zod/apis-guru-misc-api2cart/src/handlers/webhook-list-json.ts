import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { WebhookSchema } from '../components'

export const webhookListJsonHandler = new Hono().get(
  '/webhook.list.json',
  describeRoute({
    description: 'List registered webhook on the store.',
    operationId: 'WebhookList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({ webhook: z.array(WebhookSchema).exactOptional() })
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
  validator(
    'query',
    z.object({
      params: z.string().default('id,entity,action,callback').exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      entity: z.string().exactOptional(),
      action: z.string().exactOptional(),
      active: z.stringbool().exactOptional(),
      ids: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
