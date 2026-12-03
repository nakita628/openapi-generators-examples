import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaymentInstrumentGroupInfoSchema } from '../components'

export const paymentInstrumentGroupsHandler = new Hono()
  .post('/paymentInstrumentGroups', sValidator('json', PaymentInstrumentGroupInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/paymentInstrumentGroups/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentInstrumentGroups/:id/transactionRules',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
