import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const setStickerPositionInSetHandler = new Hono().post(
  '/setStickerPositionInSet',
  sValidator(
    'json',
    type({
      position: type('number.integer').describe('New sticker position in the set, zero-based'),
      sticker: type('string').describe('File identifier of the sticker'),
    }),
  ),
  sValidator(
    'form',
    type({
      position: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('New sticker position in the set, zero-based'),
      sticker: type('string').describe('File identifier of the sticker'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
