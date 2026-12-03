import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  ErrorMessageSchema,
  FacilitiesIdsResponseSchema,
  GenericErrorSchema,
} from '../../components/schemas'
import { IdsModel } from './model'

export const ids = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    ErrorMessage: ErrorMessageSchema,
    FacilitiesIdsResponse: FacilitiesIdsResponseSchema,
    GenericError: GenericErrorSchema,
  })
  .get('/ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: IdsModel.getFacilityIdsQuery,
    response: {
      200: 'FacilitiesIdsResponse',
      401: 'GenericError',
      403: 'GenericError',
      406: 'ApiError',
      429: 'ApiError',
    },
    detail: {
      tags: ['facilities'],
      summary: 'Bulk download of all facility IDs',
      description: 'Retrieves all available facility IDs only',
      operationId: 'getFacilityIds',
      security: [{ apikey: [] }],
    },
  })
