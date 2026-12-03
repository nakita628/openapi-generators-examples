import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const shopsHandler = new Hono()
  .get('/shops/:id/storefronts', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/shops/:shop_id/shipping_profiles',
    sValidator('param', type({ shop_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator(
      'query',
      type({
        'include_listing_count?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shops/:slug/feedback', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/shops/:slug/feedback/buyer', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/shops/:slug/feedback/seller', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
