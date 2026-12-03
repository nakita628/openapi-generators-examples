import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ridesPagePagePerPagePerPageHandler = new Hono()
  .get(
    '/rides?page=:page&per_page=:per_page',
    sValidator(
      'param',
      type({
        page: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        per_page: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'accept?': 'string', 'accept-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rides?page=:page&per_page=:per_page',
    sValidator('header', type({ 'accept?': 'string', 'accept-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
