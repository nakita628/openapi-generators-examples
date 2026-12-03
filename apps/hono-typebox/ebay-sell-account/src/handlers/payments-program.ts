import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const paymentsProgramHandler = new Hono()
  .get(
    '/payments_program/:marketplace_id/:payments_program_type',
    tbValidator(
      'param',
      Type.Object({ marketplace_id: Type.String(), payments_program_type: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments_program/:marketplace_id/:payments_program_type/onboarding',
    tbValidator(
      'param',
      Type.Object({ marketplace_id: Type.String(), payments_program_type: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
