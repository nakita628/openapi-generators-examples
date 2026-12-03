import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaymentInstrumentGroupInfoSchema } from '../components'

export const paymentInstrumentGroupsHandler = new Hono()
  .post('/paymentInstrumentGroups', sValidator('json', PaymentInstrumentGroupInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/paymentInstrumentGroups/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentInstrumentGroups/:id/transactionRules',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
