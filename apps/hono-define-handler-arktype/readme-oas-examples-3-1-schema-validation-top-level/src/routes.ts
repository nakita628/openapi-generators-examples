import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getAnythingNumbersHandler = defineHandler({
  query: {
    '~standard': type({
      'id-exclusive-required': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 10 & number < 20 & number % 2'),
      'id-exclusive-required-schema-v4': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 10 & number < 20 & number % 2'),
    })['~standard'],
  },
})
