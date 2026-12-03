import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    describeRoute({
      operationId: 'HooksGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    hooks: v.array(
                      v.partial(
                        v.object({
                          created: v.string(),
                          event_type: v.string(),
                          id: v.string(),
                          request_method: v.string(),
                          target_url: v.string(),
                        }),
                      ),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['hooks'],
    }),
    validator('query', v.object({ action: v.literal('read') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    describeRoute({
      operationId: 'HooksPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ id: v.pipe(v.number(), v.integer()), success: v.boolean() })),
              ),
            },
          },
          description: 'Hook subscribed',
        },
      },
      tags: ['hooks'],
    }),
    validator(
      'query',
      v.object({
        action: v.picklist(['subscribe', 'unsubscribe']),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        target_url: v.optional(v.string()),
        event_type: v.optional(v.picklist(['all', 'sms_mo', 'dlr', 'voice_status'])),
        request_method: v.optional(v.picklist(['POST', 'JSON', 'GET']), 'POST'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
