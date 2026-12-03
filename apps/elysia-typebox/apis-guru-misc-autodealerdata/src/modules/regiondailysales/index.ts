import { Elysia } from 'elysia'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { RegiondailysalesModel } from './model'

export const regiondailysales = new Elysia()
  .model({
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/regionDailySales', ({ query }) => { throw new Error('Not implemented') }, {
    query: RegiondailysalesModel.getDealerSales_regionDailySales_getQuery,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Sales Data', 'Analyst Plan Or Greater'],
      summary: 'Brand sales by region and Day',
      description:
        "Get regional sales by brand and day. Most recent data is typically only 2 days old for this endpoint.\n    \nThe Day field is in YYYY-MM-DD format. For example if you wanted sales data from April 5th of 2020 the day field would be '2020-04-05'\n\nData availability depends on region and goes back up to 2016.",
      operationId: 'getDealerSales_regionDailySales_get',
    },
  })
