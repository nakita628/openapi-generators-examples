import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  SimilarSalePriceDataSchema,
  SimilarSalePriceRespSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SimilarsalepriceModel } from './model'

export const similarsaleprice = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    SimilarSalePriceData: SimilarSalePriceDataSchema,
    SimilarSalePriceResp: SimilarSalePriceRespSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/similarSalePrice', ({ query }) => { throw new Error('Not implemented') }, {
    query: SimilarsalepriceModel.getMarket3_similarSalePrice_getQuery,
    response: { 200: 'SimilarSalePriceResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Vehicle Data', 'Premium', 'Pricing Data', 'Starter Plan Or Greater'],
      summary: 'Premium. Simple Vehicle Market Report',
      description:
        'Premium. Provides the average, stdDev, and count, of the sale price and mileage of similar new and used vehicles in a given region based off the provided VIN. \nOptionally restricts report to vehicles of the same model year and goes back up to 120 days.',
      operationId: 'getMarket3_similarSalePrice_get',
    },
  })
