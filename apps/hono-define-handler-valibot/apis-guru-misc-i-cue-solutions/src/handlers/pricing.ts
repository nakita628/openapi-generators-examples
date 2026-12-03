import { Hono } from 'hono'
import {
  postPricingBundlePricingHandler,
  postPricingCompetitivePricingHandler,
  postPricingCostPlusPricingHandler,
  postPricingDecoyPricingHandler,
  postPricingOddPricingHandler,
  postPricingPenetrationPricingHandler,
  postPricingPriceElasticityOfDemandHandler,
} from '../routes'

export const pricingHandler = new Hono()
  .post(
    '/pricing/bundle-pricing',
    postPricingBundlePricingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pricing/competitive-pricing',
    postPricingCompetitivePricingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pricing/cost-plus-pricing',
    postPricingCostPlusPricingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pricing/decoy-pricing',
    postPricingDecoyPricingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pricing/odd-pricing',
    postPricingOddPricingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pricing/penetration-pricing',
    postPricingPenetrationPricingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pricing/price-elasticity-of-demand',
    postPricingPriceElasticityOfDemandHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
