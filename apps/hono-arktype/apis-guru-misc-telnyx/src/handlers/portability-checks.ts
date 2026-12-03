import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const portabilityChecksHandler = new Hono().post(
  '/portability_checks',
  sValidator(
    'json',
    type({
      'phone_numbers?': type('string[]').describe(
        'The list of +E.164 formatted phone numbers to check for portability',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
