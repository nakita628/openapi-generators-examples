import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deploysHandler = new Hono()
  .post('/deploys/:deploy_id/cancel', sValidator('param', type({ deploy_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/deploys/:deploy_id', sValidator('param', type({ deploy_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/deploys/:deploy_id', sValidator('param', type({ deploy_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/deploys/:deploy_id/lock', sValidator('param', type({ deploy_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/deploys/:deploy_id/unlock', sValidator('param', type({ deploy_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/deploys/:deploy_id/files/:path',
    sValidator('param', type({ deploy_id: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/functions/:name',
    sValidator('param', type({ deploy_id: 'string', name: 'string' })),
    sValidator(
      'query',
      type({
        'runtime?': 'string',
        'invocation_mode?': 'string',
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-nf-retry-count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/server/:code_sha',
    sValidator('param', type({ deploy_id: 'string', code_sha: 'string' })),
    sValidator(
      'query',
      type({
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-nf-retry-count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/edge_functions/:code_sha',
    sValidator('param', type({ deploy_id: 'string', code_sha: 'string' })),
    sValidator(
      'header',
      type({
        'x-nf-retry-count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
