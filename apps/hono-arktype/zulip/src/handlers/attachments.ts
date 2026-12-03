import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attachmentsHandler = new Hono()
  .get('/attachments', (c) => { throw new Error('Not implemented') })
  .delete(
    '/attachments/:attachment_id',
    sValidator(
      'param',
      type({
        attachment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
