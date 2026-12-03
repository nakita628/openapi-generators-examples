import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { JsonObjectSchema } from '../components'

export const queryHandler = new Hono().get(
  '/query',
  sValidator(
    'query',
    type({
      'term?': 'string',
      'filters?': JsonObjectSchema,
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pageCursor?': 'string',
      'pageLimit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unknown?': type({ '[string]': 'unknown' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
