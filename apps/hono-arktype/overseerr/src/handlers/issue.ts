import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const issueHandler = new Hono()
  .get(
    '/issue',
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
        'sort?': "'added' | 'modified'",
        'filter?': "'all' | 'open' | 'resolved'",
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
    '/issue',
    sValidator(
      'json',
      type({ 'issueType?': 'number', 'message?': 'string', 'mediaId?': 'number' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/issue/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/issue/:issueId',
    sValidator(
      'param',
      type({
        issueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/issue/:issueId', sValidator('param', type({ issueId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/issue/:issueId/comment',
    sValidator(
      'param',
      type({
        issueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('json', type({ message: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue/:issueId/:status',
    sValidator('param', type({ issueId: 'string', status: "'open' | 'resolved'" })),
    (c) => { throw new Error('Not implemented') },
  )
