import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TransferInstrumentInfoSchema } from '../components'

export const transferInstrumentsHandler = new Hono()
  .post(
    '/transferInstruments',
    sValidator('header', type({ 'x-requested-verification-code?': 'string' })),
    sValidator('json', TransferInstrumentInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transferInstruments/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/transferInstruments/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/transferInstruments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-requested-verification-code?': 'string' })),
    sValidator('json', TransferInstrumentInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
