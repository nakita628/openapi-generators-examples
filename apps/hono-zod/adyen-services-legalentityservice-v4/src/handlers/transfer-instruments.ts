import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TransferInstrumentInfoSchema } from '../components'

export const transferInstrumentsHandler = new Hono()
  .post(
    '/transferInstruments',
    sValidator('header', z.object({ 'x-requested-verification-code': z.string().exactOptional() })),
    sValidator('json', TransferInstrumentInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transferInstruments/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/transferInstruments/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/transferInstruments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-requested-verification-code': z.string().exactOptional() })),
    sValidator('json', TransferInstrumentInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
