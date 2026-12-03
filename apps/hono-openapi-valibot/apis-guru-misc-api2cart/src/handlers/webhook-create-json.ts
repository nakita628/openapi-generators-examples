import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const webhookCreateJsonHandler = new Hono().post(
  '/webhook.create.json',
  describeRoute({
    description: 'Create webhook on the store and subscribe to it.',
    operationId: 'WebhookCreate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ id: v.string() })),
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
  validator(
    'query',
    v.object({
      entity: v.string(),
      action: v.string(),
      callback: v.optional(v.string()),
      label: v.optional(v.string()),
      fields: v.optional(v.string(), 'force_all'),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
