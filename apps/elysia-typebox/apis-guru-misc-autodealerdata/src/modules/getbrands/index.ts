import { Elysia } from 'elysia'
import {
  BrandRespSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GetbrandsModel } from './model'

export const getbrands = new Elysia()
  .model({
    BrandResp: BrandRespSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/getBrands', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetbrandsModel.getBrandNames_getBrands_getQuery,
    response: { 200: 'BrandResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Static Data', 'Starter Plan Or Greater'],
      summary: 'Get a list of brand names',
      description:
        'Get vehicle brand names. \n\nThese names are used as arguments for other endpoints. The names are generally not case sensitive\nwhen used with other endpoints, but it is best practice to use the names returned by this endpoint without changes.',
      operationId: 'getBrandNames_getBrands_get',
    },
  })
