import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const anythingHandler = new Hono()
  .post('/anything/image-png', (c) => { throw new Error('Not implemented') })
  .put(
    '/anything/multipart-formdata',
    sValidator(
      'form',
      type({
        'filename?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/multipart-formdata',
    sValidator(
      'form',
      type({
        'orderId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'documentFile?': 'File',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
