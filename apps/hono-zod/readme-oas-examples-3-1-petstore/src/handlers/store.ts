import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OrderSchema } from '../components'

export const storeHandler = new Hono()
  .get('/store/inventory', (c) => { throw new Error('Not implemented') })
  .post('/store/order', sValidator('json', OrderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/store/order/:orderId',
    sValidator('param', z.object({ orderId: z.coerce.bigint().pipe(z.int64().min(1n).max(10n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/order/:orderId',
    sValidator('param', z.object({ orderId: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
