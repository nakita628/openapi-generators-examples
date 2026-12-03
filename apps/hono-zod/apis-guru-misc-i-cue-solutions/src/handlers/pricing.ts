import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pricingHandler = new Hono()
  .post(
    '/pricing/bundle-pricing',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/competitive-pricing',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/cost-plus-pricing',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/decoy-pricing',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/odd-pricing',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/penetration-pricing',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/price-elasticity-of-demand',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
