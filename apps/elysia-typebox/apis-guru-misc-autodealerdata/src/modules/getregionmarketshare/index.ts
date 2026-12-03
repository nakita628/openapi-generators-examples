import { Elysia } from 'elysia'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GetregionmarketshareModel } from './model'

export const getregionmarketshare = new Elysia()
  .model({
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/getRegionMarketShare', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetregionmarketshareModel.getRegionMarketShare_getRegionMarketShare_getQuery,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Sales Data', 'Premium', 'Analyst Plan Or Greater'],
      summary: 'Market share of all brands in region',
      description:
        'Market share of a all brands in a given region by number of vehicles sold over the last 45 days.',
      operationId: 'getRegionMarketShare_getRegionMarketShare_get',
    },
  })
