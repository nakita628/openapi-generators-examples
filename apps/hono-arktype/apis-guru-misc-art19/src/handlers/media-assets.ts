import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mediaAssetsHandler = new Hono()
  .get(
    '/media_assets',
    sValidator(
      'query',
      type({
        'ids[]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/media_assets/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
