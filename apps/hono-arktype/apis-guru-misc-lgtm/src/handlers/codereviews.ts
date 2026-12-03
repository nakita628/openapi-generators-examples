import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const codereviewsHandler = new Hono()
  .post(
    '/codereviews/:project-id',
    sValidator(
      'param',
      type({
        'project-id': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        base: 'string',
        'external-id': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'review-url?': 'string',
        'callback-url?': 'string',
        'callback-secret?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/codereviews/:review-id', sValidator('param', type({ 'review-id': 'string' })), (c) => { throw new Error('Not implemented') })
