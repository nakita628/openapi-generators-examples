import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const videosHandler = new Hono()
  .post(
    '/videos/clips',
    sValidator(
      'query',
      v.object({
        editor_id: v.string(),
        broadcaster_id: v.string(),
        vod_id: v.string(),
        vod_offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        title: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          user_id: v.string(),
          game_id: v.string(),
          language: v.string(),
          period: v.picklist(['all', 'day', 'month', 'week']),
          sort: v.picklist(['time', 'trending', 'views']),
          type: v.picklist(['all', 'archive', 'highlight', 'upload']),
          first: v.string(),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
