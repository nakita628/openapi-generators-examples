import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesHandler = new Hono()
  .get(
    '/files',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files',
    sValidator(
      'query',
      type({
        'isPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hash?': 'string',
      }),
    ),
    sValidator('form', type({ file: type('File').describe('The file to be uploaded') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/files/byIdOrUrl', sValidator('query', type({ fileIdOrUrl: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/download',
    sValidator(
      'query',
      type({
        fileId: 'string',
        'validSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/url',
    sValidator(
      'query',
      type({
        url: 'string',
        'isPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
