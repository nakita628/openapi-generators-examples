import { Elysia } from 'elysia'
import {
  GetPricesRequestObjectSchema,
  Item1Schema,
  ItemsSchema,
  Response2Schema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    GetPricesRequestObject: GetPricesRequestObjectSchema,
    Item1: Item1Schema,
    Items: ItemsSchema,
    Response2: Response2Schema,
  })
  .post('/api/pricing-hub/prices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiPricingHubPricesQuery,
    headers: ApiModel.postApiPricingHubPricesHeaders,
    body: 'GetPricesRequestObject',
    response: { 200: 'Response2' },
    detail: {
      tags: ['Pricing Hub Prices'],
      summary: 'Get Prices',
      description:
        'This route retrieves and applies prices for the items that are passed in the request. Pricing Hub will select the pricing method that will be used for each item and will fetch their respective price from the selected pricing method. \r\n\r\n>ℹ️ > This feature is in closed beta, available only for selected customers. If you have any questions, contact our [Support](https://support.vtex.com/hc/en-us/requests). ',
      operationId: 'postApiPricingHubPrices',
    },
  })
