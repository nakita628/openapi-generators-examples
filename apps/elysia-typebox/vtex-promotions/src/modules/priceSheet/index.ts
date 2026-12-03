import { Elysia, t } from 'elysia'
import { PricebycontextRequestSchema, SavepriceRequestSchema } from '../../components/schemas'
import { PriceSheetModel } from './model'

export const priceSheet = new Elysia()
  .model({
    PricebycontextRequest: PricebycontextRequestSchema,
    SavepriceRequest: SavepriceRequestSchema,
  })
  .post('/price-sheet', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: PriceSheetModel.SavepriceQuery,
    headers: PriceSheetModel.SavepriceHeaders,
    body: PriceSheetModel.SavepriceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Prices (Legacy - v1)'],
      summary: 'Save Price',
      description:
        'Save price. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'Saveprice',
    },
  })
  .get('/price-sheet/all/:page/:pageSize', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PriceSheetModel.GetallpagedParams,
    query: PriceSheetModel.GetallpagedQuery,
    headers: PriceSheetModel.GetallpagedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Prices (Legacy - v1)'],
      summary: 'Get all paged prices',
      description:
        'Get all paged prices. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'Getallpaged',
    },
  })
  .post('/price-sheet/context', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: PriceSheetModel.PricebycontextQuery,
    headers: PriceSheetModel.PricebycontextHeaders,
    body: 'PricebycontextRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Prices (Legacy - v1)'],
      summary: 'Get Price by context',
      description:
        'Get price by context. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'Pricebycontext',
    },
  })
  .get('/price-sheet/:skuId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PriceSheetModel.PricebyskuIdParams,
    query: PriceSheetModel.PricebyskuIdQuery,
    headers: PriceSheetModel.PricebyskuIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Prices (Legacy - v1)'],
      summary: 'Get Price by SKU ID',
      description:
        'Price by SKU ID              \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://developers.vtex.com/docs/api-reference/pricing-api)',
      operationId: 'PricebyskuId',
    },
  })
  .delete('/price-sheet/:skuId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PriceSheetModel.DeletebyskuIdParams,
    query: PriceSheetModel.DeletebyskuIdQuery,
    headers: PriceSheetModel.DeletebyskuIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Prices (Legacy - v1)'],
      summary: 'Delete Price by SKU Id',
      description:
        'Delete all prices from an SKU. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'DeletebyskuId',
    },
  })
  .get('/price-sheet/:skuId/:tradePolicy', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PriceSheetModel.PricebyskuIdandtradePolicyParams,
    query: PriceSheetModel.PricebyskuIdandtradePolicyQuery,
    headers: PriceSheetModel.PricebyskuIdandtradePolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Prices (Legacy - v1)'],
      summary: 'Get Price by SKU ID and Trade Policy',
      description:
        'Retrieve price by SKU ID and Trade Policy. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
      operationId: 'PricebyskuIdandtradePolicy',
    },
  })
