import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const portabilityChecksHandler = new Hono().post(
  '/portability_checks',
  tbValidator(
    'json',
    Type.Object({
      phone_numbers: Type.Optional(
        Type.Array(Type.String(), {
          description: 'The list of +E.164 formatted phone numbers to check for portability',
          examples: [['+13035550000', '+13035550001', '+13035550002']],
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
