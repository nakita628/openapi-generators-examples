import { Elysia, t } from 'elysia'
import { HoldingsModel } from './model'

export const holdings = new Elysia()
  .get('/holdings', ({ query }) => { throw new Error('Not implemented') }, {
    query: HoldingsModel.getHoldingsQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Holdings'],
      summary: 'Get Holdings',
      description:
        'The get holdings service is used to get the list of holdings of a user.<br>Supported holding types can be employeeStockOption, moneyMarketFund, bond, etc. and is obtained using get holding type list service. <br>Asset classifications for the holdings need to be requested through the "include" parameter.<br>Asset classification information for holdings are not available by default, as it is a premium feature.<br>',
      operationId: 'getHoldings',
    },
  })
  .get('/holdings/assetClassificationList', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Holdings'],
      summary: 'Get Asset Classification List',
      description:
        'The get asset classifications list service is used to get the supported asset classifications. <br>The response includes different classification types like assetClass, country, sector, style, etc. and the values corresponding to each type.<br>',
      operationId: 'getAssetClassificationList',
    },
  })
  .get('/holdings/holdingTypeList', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Holdings'],
      summary: 'Get Holding Type List',
      description:
        'The get holding types list service is used to get the supported holding types.<br>The response includes different holding types such as future, moneyMarketFund, stock, etc. and it returns the supported holding types <br>',
      operationId: 'getHoldingTypeList',
    },
  })
  .get('/holdings/securities', ({ query }) => { throw new Error('Not implemented') }, {
    query: HoldingsModel.getSecuritiesQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Holdings'],
      summary: 'Get Security Details',
      description:
        'The get security details service is used to get all the security information for the holdings<br>',
      operationId: 'getSecurities',
    },
  })
