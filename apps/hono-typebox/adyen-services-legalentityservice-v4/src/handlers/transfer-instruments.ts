import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TransferInstrumentInfoSchema } from '../components'

export const transferInstrumentsHandler = new Hono()
  .post(
    '/transferInstruments',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-verification-code': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', TransferInstrumentInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transferInstruments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transferInstruments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transferInstruments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-verification-code': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', TransferInstrumentInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
