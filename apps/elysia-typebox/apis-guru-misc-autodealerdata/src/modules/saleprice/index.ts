import { Elysia } from 'elysia'
import {
  BasicModelStatsSchema,
  BasicModelStatsRespSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SalepriceModel } from './model'

export const saleprice = new Elysia()
  .model({
    BasicModelStats: BasicModelStatsSchema,
    BasicModelStatsResp: BasicModelStatsRespSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/salePrice', ({ query }) => { throw new Error('Not implemented') }, {
    query: SalepriceModel.getAvgSalePrice_salePrice_getQuery,
    response: { 200: 'BasicModelStatsResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Pricing Data', 'Starter Plan Or Greater'],
      summary: 'Stats on sale price of new vehicles',
      description:
        'Average, median, standard deviation, and population variance of the sale price of new vehicles over the last 15 days for a given brand and region.\n\nThe available brand and region names can be retrieved from their respective endpoints.',
      operationId: 'getAvgSalePrice_salePrice_get',
    },
  })
