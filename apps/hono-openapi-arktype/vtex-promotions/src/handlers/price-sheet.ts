import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PricebycontextRequestSchema, SavepriceRequestSchema } from '../components'

export const priceSheetHandler = new Hono()
  .post(
    '/price-sheet',
    describeRoute({
      deprecated: false,
      description:
        'Save price. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'Saveprice',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'vtexcommercestable' } },
        },
      ],
      summary: 'Save Price',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator('query', type({ an: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', type(SavepriceRequestSchema).array().describe('')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/all/:page/:pageSize',
    describeRoute({
      deprecated: false,
      description:
        'Get all paged prices. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'Getallpaged',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'vtexcommercestable' } },
        },
      ],
      summary: 'Get all paged prices',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator('param', type({ page: 'string', pageSize: 'string' })),
    validator('query', type({ an: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/price-sheet/context',
    describeRoute({
      deprecated: false,
      description:
        'Get price by context. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'Pricebycontext',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'vtexcommercestable' } },
        },
      ],
      summary: 'Get Price by context',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator('query', type({ an: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', PricebycontextRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/:skuId',
    describeRoute({
      deprecated: false,
      description:
        'Price by SKU ID              \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://developers.vtex.com/docs/api-reference/pricing-api)',
      operationId: 'PricebyskuId',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'vtexcommercestable' } },
        },
      ],
      summary: 'Get Price by SKU ID',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator('param', type({ skuId: 'string' })),
    validator('query', type({ an: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/price-sheet/:skuId',
    describeRoute({
      deprecated: false,
      description:
        'Delete all prices from an SKU. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'DeletebyskuId',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'exampleParameterValue' } },
        },
      ],
      summary: 'Delete Price by SKU Id',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator('param', type({ skuId: 'string' })),
    validator('query', type({ an: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/:skuId/:tradePolicy',
    describeRoute({
      deprecated: false,
      description:
        'Retrieve price by SKU ID and Trade Policy. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'PricebyskuIdandtradePolicy',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://rnb.{environment}.com.br/api/pricing/pvt',
          variables: { environment: { default: 'vtexcommercestable' } },
        },
      ],
      summary: 'Get Price by SKU ID and Trade Policy',
      tags: ['Prices (Legacy - v1)'],
    }),
    validator('param', type({ skuId: 'string', tradePolicy: 'string' })),
    validator('query', type({ an: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
