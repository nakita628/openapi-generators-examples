import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const defaultStreamsHandler = new Hono()
  .post(
    '/default_streams',
    sValidator(
      'form',
      type({
        stream_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The ID of the target channel.\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/default_streams',
    sValidator(
      'form',
      type({
        stream_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The ID of the target channel.\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
