import { Elysia } from 'elysia'
import {
  BucketEntrySchema,
  BucketRespSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SalepricehistogramModel } from './model'

export const salepricehistogram = new Elysia()
  .model({
    BucketEntry: BucketEntrySchema,
    BucketResp: BucketRespSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/salePriceHistogram', ({ query }) => { throw new Error('Not implemented') }, {
    query: SalepricehistogramModel.getModelSaleBuckets_salePriceHistogram_getQuery,
    response: { 200: 'BucketResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Pricing Data', 'Starter Plan Or Greater'],
      summary: 'Histogram of sales price of new vehicles by model',
      description:
        'Histogram of the sale price of vehicles over the last 45 days for a given model and region. \nPrice buckets are grouped in units of $1000\nThe available brand, model, and region names can be retrieved from their respective endpoints.',
      operationId: 'getModelSaleBuckets_salePriceHistogram_get',
    },
  })
