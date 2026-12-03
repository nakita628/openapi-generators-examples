import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const qshowHandler = new Hono()
  .get('/qshow', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/qshow',
    sValidator(
      'query',
      type({
        title: 'string',
        'description?': 'string',
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/qshow', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/qshow',
    sValidator(
      'query',
      type({
        id: 'string',
        'title?': 'string',
        'description?': 'string',
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qshow/list',
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/qshow/quotes', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/qshow/quotes/add',
    sValidator('query', type({ id: 'string', quoteid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qshow/quotes/remove',
    sValidator('query', type({ id: 'string', quoteid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
