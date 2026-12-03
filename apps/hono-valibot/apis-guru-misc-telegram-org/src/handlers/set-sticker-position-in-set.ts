import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const setStickerPositionInSetHandler = new Hono().post(
  '/setStickerPositionInSet',
  sValidator(
    'json',
    v.object({
      position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('New sticker position in the set, zero-based'),
      ),
      sticker: v.pipe(v.string(), v.description('File identifier of the sticker')),
    }),
  ),
  sValidator(
    'form',
    v.object({
      position: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('New sticker position in the set, zero-based'),
      ),
      sticker: v.pipe(v.string(), v.description('File identifier of the sticker')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
