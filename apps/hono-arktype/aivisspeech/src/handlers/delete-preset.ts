import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deletePresetHandler = new Hono().post(
  '/delete_preset',
  sValidator(
    'query',
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('削除するプリセットのプリセットID'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
