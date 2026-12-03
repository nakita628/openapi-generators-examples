import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaymentInstrumentGroupInfoSchema } from '../components'

export const paymentInstrumentGroupsHandler = new Hono()
  .post(
    '/paymentInstrumentGroups',
    tbValidator('json', PaymentInstrumentGroupInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstrumentGroups/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstrumentGroups/:id/transactionRules',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
