import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getHandler = new Hono()
  .get('/get/delay', sValidator('header', type({ 'user-agent': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/get/id/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/list/:page',
    sValidator(
      'param',
      type({
        page: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/uuid/:uuid',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
