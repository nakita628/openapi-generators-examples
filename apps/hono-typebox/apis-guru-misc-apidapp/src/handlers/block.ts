import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const blockHandler = new Hono()
  .get('/block', (c) => { throw new Error('Not implemented') })
  .options('/block', (c) => { throw new Error('Not implemented') })
  .get('/block/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .options('/block/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/block/:id/transaction',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/block/:id/transaction',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/block/:id/transaction/:index',
    tbValidator('param', Type.Object({ index: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/block/:id/transaction/:index',
    tbValidator('param', Type.Object({ id: Type.String(), index: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
