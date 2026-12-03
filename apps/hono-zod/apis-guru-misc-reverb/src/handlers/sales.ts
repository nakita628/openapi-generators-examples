import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const salesHandler = new Hono()
  .get('/sales/reverb', (c) => { throw new Error('Not implemented') })
  .get('/sales/seller', (c) => { throw new Error('Not implemented') })
  .post(
    '/sales/:sale_id/listings',
    sValidator('param', z.object({ sale_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales/:sale_id/listings',
    sValidator('param', z.object({ sale_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sales/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
