import { Elysia, t } from 'elysia'
import { PricingModel } from './model'

export const pricing = new Elysia()
  .post('/pricing/bundle-pricing', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PricingModel.postPricingBundlePricingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Pricing'],
      summary: 'Bundle pricing',
      description: 'Bundle pricing',
      operationId: 'postPricingBundlePricing',
    },
  })
  .post('/pricing/competitive-pricing', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PricingModel.postPricingCompetitivePricingHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Pricing'], operationId: 'postPricingCompetitivePricing' },
  })
  .post('/pricing/cost-plus-pricing', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PricingModel.postPricingCostPlusPricingHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Pricing'], operationId: 'postPricingCostPlusPricing' },
  })
  .post('/pricing/decoy-pricing', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PricingModel.postPricingDecoyPricingHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Pricing'], operationId: 'postPricingDecoyPricing' },
  })
  .post('/pricing/odd-pricing', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PricingModel.postPricingOddPricingHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Pricing'], operationId: 'postPricingOddPricing' },
  })
  .post('/pricing/penetration-pricing', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PricingModel.postPricingPenetrationPricingHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Pricing'], operationId: 'postPricingPenetrationPricing' },
  })
  .post('/pricing/price-elasticity-of-demand', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PricingModel.postPricingPriceElasticityOfDemandHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Pricing'], operationId: 'postPricingPriceElasticityOfDemand' },
  })
