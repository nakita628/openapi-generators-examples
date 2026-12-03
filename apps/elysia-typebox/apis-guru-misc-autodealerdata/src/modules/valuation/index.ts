import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  SimilarSalePriceDataSchema,
  SimilarSalePriceRespSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ValuationModel } from './model'

export const valuation = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    SimilarSalePriceData: SimilarSalePriceDataSchema,
    SimilarSalePriceResp: SimilarSalePriceRespSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/valuation', ({ query }) => { throw new Error('Not implemented') }, {
    query: ValuationModel.getMarket4_valuation_getQuery,
    response: { 200: 'SimilarSalePriceResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Vehicle Data', 'Premium', 'Pricing Data', 'Developer Plan Or Greater'],
      summary: 'Premium. Simple Vehicle Market Report Over Arbitrary Locations and Vehicles.',
      description:
        'Premium. Provides the average, stdDev, and count, of the sale price and mileage of similar new or used vehicles based off the provided VIN \nand matching the provided other search criteria. This endpoint can be easily used to determine market values in arbitrary geographic locations (like a city)\nfor specific vehicles.\nSee /listings2 endpoint for documentation on location, vehicle, and time search parameters. \nDate selection is restricted by your subscription tier, same as with the /listings2 endpoint.\nOptionally restricts report to vehicles of the same model year. ',
      operationId: 'getMarket4_valuation_get',
    },
  })
