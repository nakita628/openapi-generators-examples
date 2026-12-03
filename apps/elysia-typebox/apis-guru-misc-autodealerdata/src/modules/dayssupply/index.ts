import { Elysia } from 'elysia'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { DayssupplyModel } from './model'

export const dayssupply = new Elysia()
  .model({
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/daysSupply', ({ query }) => { throw new Error('Not implemented') }, {
    query: DayssupplyModel.daysSupply_daysSupply_getQuery,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Supply Data', 'Developer Plan Or Greater'],
      summary: 'Days worth of supply left on dealer lots',
      description:
        'Average, median, standard deviation, population variance, and whole region average of the \ndays of supply left on dealer lots for a given brand and region. The average, median, stdDev, and pVar fields are calculated on\na dealer by dealer basis while the whole region average treats the entire region like a single dealership. \nThe average field may differ from the whole region average, especially when dealers are out of \na given model. \n\nThe available brand and region names can be retrieved from their respective endpoints.',
      operationId: 'daysSupply_daysSupply_get',
    },
  })
