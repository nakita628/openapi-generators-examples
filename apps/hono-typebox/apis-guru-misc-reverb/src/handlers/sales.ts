import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const salesHandler = new Hono()
  .get('/sales/reverb', (c) => { throw new Error('Not implemented') })
  .get('/sales/seller', (c) => { throw new Error('Not implemented') })
  .post(
    '/sales/:sale_id/listings',
    tbValidator('param', Type.Object({ sale_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales/:sale_id/listings',
    tbValidator('param', Type.Object({ sale_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sales/:slug', tbValidator('param', Type.Object({ slug: Type.String() })), (c) => { throw new Error('Not implemented') })
