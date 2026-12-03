import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const shopsHandler = new Hono()
  .get('/shops/:id/storefronts', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/shops/:shop_id/shipping_profiles',
    sValidator('param', z.object({ shop_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('query', z.object({ include_listing_count: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shops/:slug/feedback', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/shops/:slug/feedback/buyer',
    sValidator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug/feedback/seller',
    sValidator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
