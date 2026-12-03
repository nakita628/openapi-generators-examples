import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AddAddressRequestSchema, AddKeyRequestSchema, UpdateKeyRequestSchema } from '../components'

export const addressesHandler = new Hono()
  .get('/addresses', (c) => { throw new Error('Not implemented') })
  .post('/addresses', tbValidator('json', AddAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/addresses/:address',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/keys',
    tbValidator('param', Type.Object({ address: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses/:address/keys',
    tbValidator('param', Type.Object({ address: Type.String() })),
    tbValidator('json', AddKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/keys/:key',
    tbValidator('param', Type.Object({ address: Type.String(), key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/addresses/:address/keys/:key',
    tbValidator('param', Type.Object({ address: Type.String(), key: Type.String() })),
    tbValidator('json', UpdateKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addresses/:address/keys/:key',
    tbValidator('param', Type.Object({ address: Type.String(), key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
