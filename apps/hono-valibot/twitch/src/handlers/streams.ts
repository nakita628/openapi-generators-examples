import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateStreamMarkerBodySchema } from '../components'

export const streamsHandler = new Hono()
  .get('/streams/key', sValidator('query', v.object({ broadcaster_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/streams',
    sValidator(
      'query',
      v.partial(
        v.object({
          user_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          user_login: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          game_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          type: v.picklist(['all', 'live']),
          language: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          before: v.string(),
          after: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams/followed',
    sValidator(
      'query',
      v.object({
        user_id: v.string(),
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
    '/streams/markers',
    sValidator(
      'query',
      v.partial(
        v.object({
          user_id: v.string(),
          video_id: v.string(),
          first: v.string(),
          before: v.string(),
          after: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/streams/markers', sValidator('json', CreateStreamMarkerBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/streams/tags', sValidator('query', v.object({ broadcaster_id: v.string() })), (c) => { throw new Error('Not implemented') })
