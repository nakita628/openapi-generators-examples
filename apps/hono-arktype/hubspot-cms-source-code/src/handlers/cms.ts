import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FileExtractRequestSchema } from '../components'

export const cmsHandler = new Hono()
  .post(
    '/cms/source-code/2026-09/extract/async',
    sValidator('json', FileExtractRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/extract/async/tasks/:taskId/status',
    sValidator(
      'param',
      type({
        taskId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator('param', type({ environment: 'string', path: type('string').and(/.+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator('param', type({ environment: 'string', path: type('string').and(/.+/) })),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator('param', type({ environment: 'string', path: type('string').and(/.+/) })),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/source-code/2026-09/:environment/content/:path',
    sValidator('param', type({ environment: 'string', path: type('string').and(/.+/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/:environment/metadata/:path',
    sValidator('param', type({ environment: 'string', path: type('string').and(/.+/) })),
    sValidator('query', type({ 'properties?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/source-code/2026-09/:environment/validate/:path',
    sValidator(
      'param',
      type({ environment: type('string').and(/.+/), path: type('string').and(/.+/) }),
    ),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
