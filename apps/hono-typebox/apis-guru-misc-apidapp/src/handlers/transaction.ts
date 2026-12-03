import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const transactionHandler = new Hono()
  .post('/transaction', (c) => { throw new Error('Not implemented') })
  .options('/transaction', (c) => { throw new Error('Not implemented') })
  .get('/transaction/:hash', tbValidator('param', Type.Object({ hash: Type.String() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/transaction/:hash',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transaction/:hash/receipt',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transaction/:hash/receipt',
    tbValidator('param', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
