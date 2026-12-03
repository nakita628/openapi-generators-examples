import { Elysia } from 'elysia'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GetregionbrandmarketshareModel } from './model'

export const getregionbrandmarketshare = new Elysia()
  .model({
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/getRegionBrandMarketShare', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      GetregionbrandmarketshareModel.getRegionBrandMarketShare_getRegionBrandMarketShare_getQuery,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Sales Data', 'Analyst Plan Or Greater'],
      summary: 'Market share of a brand in region',
      description:
        'Market share of a given brand in a given region by number of vehicles sold over the last 45 days.',
      operationId: 'getRegionBrandMarketShare_getRegionBrandMarketShare_get',
    },
  })
