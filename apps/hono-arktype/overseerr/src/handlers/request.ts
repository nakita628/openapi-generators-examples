import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const requestHandler = new Hono()
  .get(
    '/request',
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
          "'all' | 'approved' | 'available' | 'pending' | 'processing' | 'unavailable' | 'failed' | 'deleted' | 'completed' | null",
        'sort?': "'added' | 'modified'",
        'requestedBy?': type('unknown').pipe(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request',
    sValidator(
      'json',
      type({
        mediaType: "'movie' | 'tv'",
        mediaId: 'number',
        'tvdbId?': 'number',
        'seasons?': "number >= 0[] | 'all'",
        'is4k?': 'boolean',
        'serverId?': 'number',
        'profileId?': 'number',
        'rootFolder?': 'string',
        'languageProfileId?': 'number',
        'userId?': 'number | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/request/count', (c) => { throw new Error('Not implemented') })
  .get('/request/:requestId', sValidator('param', type({ requestId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/request/:requestId',
    sValidator('param', type({ requestId: 'string' })),
    sValidator(
      'json',
      type({
        mediaType: "'movie' | 'tv'",
        'seasons?': 'number >= 0[]',
        'is4k?': 'boolean',
        'serverId?': 'number',
        'profileId?': 'number',
        'rootFolder?': 'string',
        'languageProfileId?': 'number',
        'userId?': 'number | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/request/:requestId', sValidator('param', type({ requestId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/request/:requestId/retry', sValidator('param', type({ requestId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/request/:requestId/:status',
    sValidator('param', type({ requestId: 'string', status: "'approve' | 'decline'" })),
    (c) => { throw new Error('Not implemented') },
  )
