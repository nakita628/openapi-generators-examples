import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const paymentsProgramHandler = new Hono()
  .get(
    '/payments_program/:marketplace_id/:payments_program_type',
    sValidator('param', type({ marketplace_id: 'string', payments_program_type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments_program/:marketplace_id/:payments_program_type/onboarding',
    sValidator('param', type({ marketplace_id: 'string', payments_program_type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
