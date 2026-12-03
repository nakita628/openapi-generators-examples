import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PaymentInstrumentGroupInfoSchema } from '../components'

export const paymentInstrumentGroupsHandler = new Hono()
  .post(
    '/paymentInstrumentGroups',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInstrumentGroupInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstrumentGroups/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstrumentGroups/:id/transactionRules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
