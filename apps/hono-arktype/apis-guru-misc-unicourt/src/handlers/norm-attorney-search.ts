import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const normAttorneySearchHandler = new Hono()
  .get(
    '/normAttorneySearch',
    sValidator(
      'query',
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normAttorneySearch/:normAttorneySearchId',
    sValidator(
      'param',
      type({
        normAttorneySearchId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
