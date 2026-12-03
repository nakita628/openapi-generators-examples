import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const iconsHandler = new Hono()
  .get(
    '/icons/:set/:timeOfDay/:first',
    sValidator('param', type({ set: 'string', timeOfDay: 'string', first: 'string' })),
    sValidator(
      'query',
      type({
        'size?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'small' | 'medium' | 'large'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 10 & number.integer <= 500'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fontsize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 24'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/icons/:set/:timeOfDay/:first/:second',
    sValidator(
      'param',
      type({ set: 'string', timeOfDay: 'string', first: 'string', second: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'size?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'small' | 'medium' | 'large'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 10 & number.integer <= 500'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fontsize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 24'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/icons', (c) => { throw new Error('Not implemented') })
