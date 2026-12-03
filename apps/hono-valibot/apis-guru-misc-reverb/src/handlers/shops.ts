import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const shopsHandler = new Hono()
  .get('/shops/:id/storefronts', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/shops/:shop_id/shipping_profiles',
    sValidator('param', v.object({ shop_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_listing_count: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shops/:slug/feedback', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/shops/:slug/feedback/buyer',
    sValidator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug/feedback/seller',
    sValidator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
