import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const setChatStickerSetHandler = new Hono().post(
  '/setChatStickerSet',
  sValidator(
    'json',
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
      ),
      sticker_set_name: type('string').describe(
        'Name of the sticker set to be set as the group sticker set',
      ),
    }),
  ),
  sValidator(
    'form',
    type({
      chat_id: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        ),
      sticker_set_name: type('string').describe(
        'Name of the sticker set to be set as the group sticker set',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
