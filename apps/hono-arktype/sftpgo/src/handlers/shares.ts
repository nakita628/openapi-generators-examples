import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sharesHandler = new Hono()
  .get(
    '/shares/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'compress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'form',
      type({
        'filenames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('File[]')
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shares/:id/files',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shares/:id/dirs',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/:id/:fileName',
    sValidator('param', type({ id: 'string', fileName: 'string' })),
    sValidator(
      'header',
      type({
        'x-sftpgo-mtime?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
