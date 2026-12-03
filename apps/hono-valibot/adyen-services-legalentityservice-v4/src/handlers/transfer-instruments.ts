import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TransferInstrumentInfoSchema } from '../components'

export const transferInstrumentsHandler = new Hono()
  .post(
    '/transferInstruments',
    sValidator('header', v.partial(v.object({ 'x-requested-verification-code': v.string() }))),
    sValidator('json', TransferInstrumentInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transferInstruments/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/transferInstruments/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/transferInstruments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-requested-verification-code': v.string() }))),
    sValidator('json', TransferInstrumentInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
