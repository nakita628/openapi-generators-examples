import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const previewHandler = new Hono()
  .get('/preview/:sandboxId/public', sValidator('param', type({ sandboxId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/preview/:sandboxId/validate/:authToken',
    sValidator('param', type({ sandboxId: 'string', authToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/preview/:sandboxId/access', sValidator('param', type({ sandboxId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/preview/:signedPreviewToken/:port/sandbox-id',
    sValidator(
      'param',
      type({
        signedPreviewToken: 'string',
        port: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
