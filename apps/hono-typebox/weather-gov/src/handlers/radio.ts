import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const radioHandler = new Hono()
  .get(
    '/radio',
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radio/:callSign',
    tbValidator('param', Type.Object({ callSign: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radio/:callSign/broadcast',
    tbValidator('param', Type.Object({ callSign: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
