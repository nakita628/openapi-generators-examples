import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const postReviewHandler = new Hono().post(
  '/post-review',
  sValidator(
    'query',
    type({
      user_email: type('string').describe(
        "User's email must exist and must not use a professional domain (I.E., not from a free service).",
      ),
      'user_name?': 'string',
      rating: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3 | 4 | 5'),
    }),
  ),
  sValidator(
    'json',
    type({ rating: 'number.integer', user_email: 'string', 'user_name?': 'string' }).describe(
      'The user_email must use a professional domain, free domains are not supported. ',
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
