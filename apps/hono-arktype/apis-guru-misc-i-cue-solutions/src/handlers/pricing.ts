import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pricingHandler = new Hono()
  .post('/pricing/bundle-pricing', sValidator('header', type({ 'token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/pricing/competitive-pricing',
    sValidator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/pricing/cost-plus-pricing', sValidator('header', type({ 'token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/pricing/decoy-pricing', sValidator('header', type({ 'token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/pricing/odd-pricing', sValidator('header', type({ 'token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/pricing/penetration-pricing',
    sValidator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/price-elasticity-of-demand',
    sValidator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
