import { Elysia } from 'elysia'
import { ErrorSchema, PriceEstimateSchema, ProductSchema } from '../../components/schemas'
import { EstimatesModel } from './model'

export const estimates = new Elysia()
  .model({ Error: ErrorSchema, PriceEstimate: PriceEstimateSchema, Product: ProductSchema })
  .get('/estimates/price', ({ query }) => { throw new Error('Not implemented') }, {
    query: EstimatesModel.getEstimatesPriceQuery,
    response: { 200: EstimatesModel.getEstimatesPriceResponse200, default: 'Error' },
    detail: {
      tags: ['Estimates'],
      summary: 'Price Estimates',
      description:
        'The Price Estimates endpoint returns an estimated price range for each product offered at a given location. The price estimate is provided as a formatted string with the full price range and the localized currency symbol.<br><br>The response also includes low and high estimates, and the [ISO 4217](http://en.wikipedia.org/wiki/ISO_4217) currency code for situations requiring currency conversion. When surge is active for a particular product, its surge_multiplier will be greater than 1, but the price estimate already factors in this multiplier.',
      operationId: 'getEstimatesPrice',
    },
  })
  .get('/estimates/time', ({ query }) => { throw new Error('Not implemented') }, {
    query: EstimatesModel.getEstimatesTimeQuery,
    response: { 200: EstimatesModel.getEstimatesTimeResponse200, default: 'Error' },
    detail: {
      tags: ['Estimates'],
      summary: 'Time Estimates',
      description:
        'The Time Estimates endpoint returns ETAs for all products offered at a given location, with the responses expressed as integers in seconds. We recommend that this endpoint be called every minute to provide the most accurate, up-to-date ETAs.',
      operationId: 'getEstimatesTime',
    },
  })
