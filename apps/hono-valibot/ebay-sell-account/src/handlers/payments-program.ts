import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const paymentsProgramHandler = new Hono()
  .get(
    '/payments_program/:marketplace_id/:payments_program_type',
    sValidator(
      'param',
      v.object({ marketplace_id: v.string(), payments_program_type: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments_program/:marketplace_id/:payments_program_type/onboarding',
    sValidator(
      'param',
      v.object({ marketplace_id: v.string(), payments_program_type: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
