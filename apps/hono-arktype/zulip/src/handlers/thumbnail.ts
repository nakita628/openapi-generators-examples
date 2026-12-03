import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const thumbnailHandler = new Hono().get(
  '/thumbnail/status/:realm_id_str/:filename',
  sValidator(
    'param',
    type({
      realm_id_str: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      filename: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
