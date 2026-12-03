import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const portabilityChecksHandler = new Hono().post(
  '/portability_checks',
  sValidator(
    'json',
    v.partial(
      v.object({
        phone_numbers: v.pipe(
          v.array(v.string()),
          v.description('The list of +E.164 formatted phone numbers to check for portability'),
          v.metadata({ examples: [['+13035550000', '+13035550001', '+13035550002']] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
