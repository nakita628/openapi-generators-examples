import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const portabilityChecksHandler = new Hono().post(
  '/portability_checks',
  sValidator(
    'json',
    z.object({
      phone_numbers: z
        .array(z.string())
        .meta({
          description: 'The list of +E.164 formatted phone numbers to check for portability',
          examples: [['+13035550000', '+13035550001', '+13035550002']],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
