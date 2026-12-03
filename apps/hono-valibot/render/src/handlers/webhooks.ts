import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    sValidator(
      'json',
      v.object({
        ownerId: v.pipe(
          v.string(),
          v.description(
            'The ID of the owner (team or personal user) whose resources should be returned',
          ),
        ),
        url: v.string(),
        name: v.string(),
        enabled: v.boolean(),
        eventFilter: v.pipe(
          v.array(
            v.lazy(
              () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
            ),
          ),
          v.description(
            'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId',
    sValidator(
      'param',
      v.object({
        webhookId: v.pipe(
          v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    sValidator(
      'param',
      v.object({
        webhookId: v.pipe(
          v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhookId',
    sValidator(
      'param',
      v.object({
        webhookId: v.pipe(
          v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.string(),
          url: v.string(),
          enabled: v.boolean(),
          eventFilter: v.lazy(
            () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId/events',
    sValidator(
      'query',
      v.object({
        sentBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sentAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
