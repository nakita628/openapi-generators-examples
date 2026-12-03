import { Elysia, t } from 'elysia'
import {
  CountryObjectSchema,
  NetworkObjectSchema,
  PricingCountriesResponseSchema,
} from '../../components/schemas'
import { GetFullPricingModel } from './model'

export const getFullPricing = new Elysia()
  .model({
    CountryObject: CountryObjectSchema,
    NetworkObject: NetworkObjectSchema,
    PricingCountriesResponse: PricingCountriesResponseSchema,
  })
  .get('/get-full-pricing/outbound/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GetFullPricingModel.retrievePricingAllCountriesParams,
    query: GetFullPricingModel.retrievePricingAllCountriesQuery,
    response: {
      200: 'PricingCountriesResponse',
      400: GetFullPricingModel.retrievePricingAllCountriesResponse400,
      401: GetFullPricingModel.retrievePricingAllCountriesResponse401,
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Pricing'],
      summary: 'Retrieve outbound pricing for all countries.',
      description: 'Retrieves the pricing information for all countries.\n',
      operationId: 'retrievePricingAllCountries',
    },
  })
