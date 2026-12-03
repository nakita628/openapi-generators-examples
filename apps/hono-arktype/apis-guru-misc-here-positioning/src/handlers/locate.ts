import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LocateSchema } from '../components'

export const locateHandler = new Hono().post(
  '/locate',
  sValidator(
    'query',
    type({
      'confidence?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 50 & number.integer <= 99'),
      'fallback?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'any' | 'area' | 'singleWifi'").array(),
      ),
      'desired?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'altitude'[]"),
      'required?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'altitude'[]"),
    }),
  ),
  sValidator('header', type({ 'content-encoding?': "'gzip'", 'x-request-id?': 'string' })),
  sValidator('json', LocateSchema),
  (c) => { throw new Error('Not implemented') },
)
