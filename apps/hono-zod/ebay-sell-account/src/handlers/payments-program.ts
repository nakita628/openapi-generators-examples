import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const paymentsProgramHandler = new Hono()
  .get(
    '/payments_program/:marketplace_id/:payments_program_type',
    sValidator(
      'param',
      z.object({ marketplace_id: z.string(), payments_program_type: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments_program/:marketplace_id/:payments_program_type/onboarding',
    sValidator(
      'param',
      z.object({ marketplace_id: z.string(), payments_program_type: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
