import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get('/api/v1', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/holidays',
    sValidator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2016 & number.integer <= 2029'),
        'federal?': "'1' | '0' | 'true' | 'false'",
        'optional?': "'1' | '0' | 'true' | 'false'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/holidays/:holidayId',
    sValidator(
      'param',
      type({
        holidayId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 32'),
      }),
    ),
    sValidator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2016 & number.integer <= 2029'),
        'optional?': "'1' | '0' | 'true' | 'false'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces',
    sValidator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2016 & number.integer <= 2029'),
        'optional?': "'1' | '0' | 'true' | 'false'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces/:provinceId',
    sValidator(
      'param',
      type({
        provinceId:
          "'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NS' | 'NT' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'",
      }),
    ),
    sValidator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2016 & number.integer <= 2029'),
        'optional?': "'1' | '0' | 'true' | 'false'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/spec', (c) => { throw new Error('Not implemented') })
