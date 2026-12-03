import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const salesHandler = new Hono()
  .get('/sales/reverb', (c) => { throw new Error('Not implemented') })
  .get('/sales/seller', (c) => { throw new Error('Not implemented') })
  .post(
    '/sales/:sale_id/listings',
    sValidator('param', v.object({ sale_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales/:sale_id/listings',
    sValidator('param', v.object({ sale_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sales/:slug', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
