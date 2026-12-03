import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const minuteUsageHandler = new Hono().post(
  '/minute-usage',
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
  sValidator(
    'json',
    type({
      month: type('number.integer >= 1 & number.integer <= 12').describe(
        'The month being requested, with a value of 1-12.',
      ),
      year: type('number.integer >= 2018 & number.integer <= 3000').describe(
        'The year being requested, in the format of YYYY.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
