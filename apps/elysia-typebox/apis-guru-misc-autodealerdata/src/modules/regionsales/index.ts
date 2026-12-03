import { Elysia } from 'elysia'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { RegionsalesModel } from './model'

export const regionsales = new Elysia()
  .model({
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/regionSales', ({ query }) => { throw new Error('Not implemented') }, {
    query: RegionsalesModel.getDealerSales_regionSales_getQuery,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Sales Data', 'Premium', 'Analyst Plan Or Greater'],
      summary: 'Premium. Brand sales by region and month',
      description:
        "Premium. Get regional sales by brand and month, broken down by day. Most recent data is typically only 2 days old for this endpoint.\n    \nThe month field is in YYYY-MM-DD format. For example if you wanted sales data from April of 2020 the month field would be '2020-04-01'\n\nData availability depends on region and goes back up to 2016.",
      operationId: 'getDealerSales_regionSales_get',
    },
  })
