import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaymentInstrumentGroupInfoSchema } from '../components'

export const paymentInstrumentGroupsHandler = new Hono()
  .post('/paymentInstrumentGroups', sValidator('json', PaymentInstrumentGroupInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/paymentInstrumentGroups/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentInstrumentGroups/:id/transactionRules',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
