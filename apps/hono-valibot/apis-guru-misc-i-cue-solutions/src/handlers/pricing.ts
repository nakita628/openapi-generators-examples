import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pricingHandler = new Hono()
  .post(
    '/pricing/bundle-pricing',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/competitive-pricing',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/cost-plus-pricing',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/decoy-pricing',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/odd-pricing',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/penetration-pricing',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/price-elasticity-of-demand',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
