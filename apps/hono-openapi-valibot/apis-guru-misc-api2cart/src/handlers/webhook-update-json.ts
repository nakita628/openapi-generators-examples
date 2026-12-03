import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(v.object({ updated: v.string() })),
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
      id: v.string(),
      callback: v.optional(v.string()),
      label: v.optional(v.string()),
      fields: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
