import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { A2CDateTimeSchema } from '../components'

export const accountFailedWebhooksJsonHandler = new Hono().get(
  '/account.failed_webhooks.json',
  describeRoute({
    description: 'List webhooks that was not delivered to the callback.',
    operationId: 'AccountFailedWebhooks',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({
                      all_failed_webhook: v.string(),
                      webhook: v.array(
                        v.partial(
                          v.object({
                            entity_id: v.string(),
                            time: A2CDateTimeSchema,
                            webhook_id: v.pipe(v.number(), v.integer()),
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
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  validator(
    'query',
    v.object({
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      start: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      ids: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
