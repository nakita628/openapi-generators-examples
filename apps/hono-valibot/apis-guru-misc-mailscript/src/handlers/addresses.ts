import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AddAddressRequestSchema, AddKeyRequestSchema, UpdateKeyRequestSchema } from '../components'

export const addressesHandler = new Hono()
  .get('/addresses', (c) => { throw new Error('Not implemented') })
  .post('/addresses', sValidator('json', AddAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/addresses/:address', sValidator('param', v.object({ address: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/addresses/:address/keys',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses/:address/keys',
    sValidator('param', v.object({ address: v.string() })),
    sValidator('json', AddKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/keys/:key',
    sValidator('param', v.object({ address: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/addresses/:address/keys/:key',
    sValidator('param', v.object({ address: v.string(), key: v.string() })),
    sValidator('json', UpdateKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addresses/:address/keys/:key',
    sValidator('param', v.object({ address: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
