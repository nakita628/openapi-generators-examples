import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getBng2latlongEastingNorthingHandler = defineHandler({
  param: {
    '~standard': type({
      easting: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      northing: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'easting?': 'number.integer',
      'error?': 'string',
      'latitude?': 'number',
      'longitude?': 'number',
      'northing?': 'number.integer',
      'status?': "'ok' | 'error'",
    })['~standard'],
  },
})
