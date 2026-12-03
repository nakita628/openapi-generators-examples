import { Elysia } from 'elysia'
import { CatalogModel } from './model'

export const catalog = new Elysia().get(
  '/catalog/pvt/skusellers/:skuId',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: CatalogModel.GetbySkuIdParams,
    headers: CatalogModel.GetbySkuIdHeaders,
    response: { 200: CatalogModel.GetbySkuIdResponse200 },
    detail: {
      tags: ['SKU Bindings'],
      summary: 'Get SKU Bindings by SKU ID',
      description:
        'Retrieves SKU Bindings details by SKU ID.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 48,\r\n        "SellerId": "cosmetics1",\r\n        "StockKeepingUnitId": 1,\r\n        "SellerSkuId": "42",\r\n        "IsActive": true,\r\n        "LastUpdateDate": "2020-10-21T19:13:00.657",\r\n        "SalesPolicy": 0\r\n    }\r\n]\r\n```',
      operationId: 'GetbySkuId',
    },
  },
)
