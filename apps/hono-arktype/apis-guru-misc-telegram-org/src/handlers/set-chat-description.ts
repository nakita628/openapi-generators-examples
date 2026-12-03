import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const setChatDescriptionHandler = new Hono().post(
  '/setChatDescription',
  sValidator(
    'json',
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      'description?': type('string').describe('New chat description, 0-255 characters'),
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
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      'description?': type('string').describe('New chat description, 0-255 characters'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
