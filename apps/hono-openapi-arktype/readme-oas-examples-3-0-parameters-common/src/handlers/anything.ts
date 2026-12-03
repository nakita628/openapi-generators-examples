import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const anythingHandler = new Hono()
  .get(
    '/anything/:id',
    describeRoute({
      summary: '[get] Summary',
      description: '[get] Description',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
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
    validator('header', type({ 'x-extra-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/:id',
    describeRoute({
      summary: '[post] Summary',
      description: '[post] Description',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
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
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
    ),
    validator('header', type({ 'x-extra-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/:id/:action',
    describeRoute({
      summary: '[get] Summary',
      description: '[get] Description',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        action: "'lists' | 'statistics'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/:id/:action/:id',
    describeRoute({
      summary: '[get] Summary',
      description: '[get] Description',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        action: "'lists' | 'statistics'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/:id/override',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
