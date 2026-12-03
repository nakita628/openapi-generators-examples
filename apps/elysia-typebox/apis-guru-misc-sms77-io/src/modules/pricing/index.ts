import { Elysia, t } from 'elysia'
import { PricingModel } from './model'

export const pricing = new Elysia().get('/pricing', ({ query }) => { throw new Error('Not implemented') }, {
  query: PricingModel.PricingQuery,
  response: { 200: t.Void() },
  detail: { tags: ['pricing'], operationId: 'Pricing' },
})
