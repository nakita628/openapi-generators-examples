import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const searchTypePhoneNumbersHandler = new Hono().get(
  '/search#type=phone-numbers',
  sValidator(
    'query',
    type({
      'area-code?': 'string',
      'city?': 'string',
      'country?': type('string').and(/[A-Z]{2}/),
      'state?': 'string',
      'toll-free-prefix?': type('string')
        .and(/^8(00|33|44|55|66|77|88)$/)
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
      'phone-number-type?': "'Local' | 'TollFree'",
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'next-token?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
      type: "'phone-numbers'",
    }),
  ),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
