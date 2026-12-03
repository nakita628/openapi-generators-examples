import { Elysia, t } from 'elysia'
import {
  CountryObjectSchema,
  NetworkObjectSchema,
  PricingCountriesResponseSchema,
} from '../../components/schemas'
import { GetPrefixPricingModel } from './model'

export const getPrefixPricing = new Elysia()
  .model({
    CountryObject: CountryObjectSchema,
    NetworkObject: NetworkObjectSchema,
    PricingCountriesResponse: PricingCountriesResponseSchema,
  })
  .get('/get-prefix-pricing/outbound/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GetPrefixPricingModel.retrievePrefixPricingParams,
    query: GetPrefixPricingModel.retrievePrefixPricingQuery,
    response: {
      200: 'PricingCountriesResponse',
      400: GetPrefixPricingModel.retrievePrefixPricingResponse400,
      401: GetPrefixPricingModel.retrievePrefixPricingResponse401,
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Pricing'],
      summary: 'Retrieve outbound pricing for a specific dialing prefix.',
      description: 'Retrieves the pricing information based on the dialing prefix.\n',
      operationId: 'retrievePrefixPricing',
    },
  })
