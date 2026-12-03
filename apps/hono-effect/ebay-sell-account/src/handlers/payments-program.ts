import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const paymentsProgramHandler = new Hono()
  .get(
    '/payments_program/:marketplace_id/:payments_program_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ marketplace_id: Schema.String, payments_program_type: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments_program/:marketplace_id/:payments_program_type/onboarding',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ marketplace_id: Schema.String, payments_program_type: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
