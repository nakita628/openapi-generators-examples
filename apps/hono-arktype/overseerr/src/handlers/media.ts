import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mediaHandler = new Hono()
  .get(
    '/media',
    sValidator(
      'query',
      type({
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'filter?':
          "'all' | 'available' | 'partial' | 'allavailable' | 'processing' | 'pending' | 'deleted' | null",
        'sort?': "'added' | 'modified' | 'mediaAdded'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/media/:mediaId', sValidator('param', type({ mediaId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/media/:mediaId/:status',
    sValidator(
      'param',
      type({
        mediaId: 'string',
        status: "'available' | 'partial' | 'processing' | 'pending' | 'unknown' | 'deleted'",
      }),
    ),
    sValidator('json', type({ 'is4k?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/media/:mediaId/watch_data', sValidator('param', type({ mediaId: 'string' })), (c) => { throw new Error('Not implemented') })
