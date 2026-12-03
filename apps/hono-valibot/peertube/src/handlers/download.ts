import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UUIDv4Schema, ShortUUIDSchema } from '../components'

export const downloadHandler = new Hono().get(
  '/download/videos/generate/:videoIdOrUUID',
  sValidator(
    'param',
    v.object({
      videoIdOrUUID: v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  sValidator(
    'query',
    v.object({
      videoFileIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      videoFileToken: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
