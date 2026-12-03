import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StartCommercialBodySchema, ModifyChannelInformationBodySchema } from '../components'

export const channelsHandler = new Hono()
  .post('/channels/commercial', sValidator('json', StartCommercialBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/channels/ads', sValidator('query', v.object({ broadcaster_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/ads/schedule/snooze',
    sValidator('query', v.object({ broadcaster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels',
    sValidator('query', v.object({ broadcaster_id: v.string() })),
    sValidator('json', ModifyChannelInformationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/editors',
    sValidator('query', v.object({ broadcaster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/followed',
    sValidator(
      'query',
      v.object({
        user_id: v.string(),
        broadcaster_id: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/followers',
    sValidator(
      'query',
      v.object({
        user_id: v.optional(v.string()),
        broadcaster_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/vips',
    sValidator(
      'query',
      v.object({
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        broadcaster_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/vips',
    sValidator('query', v.object({ user_id: v.string(), broadcaster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/vips',
    sValidator('query', v.object({ user_id: v.string(), broadcaster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
