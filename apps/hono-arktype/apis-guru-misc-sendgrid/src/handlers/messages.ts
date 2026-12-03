import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const messagesHandler = new Hono()
  .get(
    '/messages',
    sValidator(
      'query',
      type({
        query: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
      }),
    ),
    sValidator(
      'header',
      type({ 'x-query-id?': 'string', 'x-cursor?': 'string', authorization: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/download',
    sValidator('query', type({ 'query?': 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/download/:download_uuid',
    sValidator('param', type({ download_uuid: 'string.uuid' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:msg_id',
    sValidator('param', type({ msg_id: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
