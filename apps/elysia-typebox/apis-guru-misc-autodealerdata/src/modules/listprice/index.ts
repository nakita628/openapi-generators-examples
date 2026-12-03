import { Elysia } from 'elysia'
import {
  BasicModelStatsSchema,
  BasicModelStatsRespSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ListpriceModel } from './model'

export const listprice = new Elysia()
  .model({
    BasicModelStats: BasicModelStatsSchema,
    BasicModelStatsResp: BasicModelStatsRespSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/listPrice', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListpriceModel.getAvgListPrice_listPrice_getQuery,
    response: { 200: 'BasicModelStatsResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Pricing Data', 'Starter Plan Or Greater'],
      summary: 'Stats on ask price of new vehicles',
      description:
        'Average, median, standard deviation, and population variance of the ask price of new vehicles over the last 15 days for a given brand and region.\n\nThe available brand and region names can be retrieved from their respective endpoints.',
      operationId: 'getAvgListPrice_listPrice_get',
    },
  })
