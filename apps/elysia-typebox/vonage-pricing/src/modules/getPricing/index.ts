import { Elysia, t } from 'elysia'
import { NetworkObjectSchema, PricingCountryResponseSchema } from '../../components/schemas'
import { GetPricingModel } from './model'

export const getPricing = new Elysia()
  .model({
    NetworkObject: NetworkObjectSchema,
    PricingCountryResponse: PricingCountryResponseSchema,
  })
  .get('/get-pricing/outbound/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GetPricingModel.retrievePricingCountryParams,
    query: GetPricingModel.retrievePricingCountryQuery,
    response: {
      200: 'PricingCountryResponse',
      400: GetPricingModel.retrievePricingCountryResponse400,
      401: GetPricingModel.retrievePricingCountryResponse401,
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Pricing'],
      summary: 'Retrieve outbound pricing for a specific country.',
      description: 'Retrieves the pricing information based on the specified country.\n',
      operationId: 'retrievePricingCountry',
    },
  })
