import { Elysia } from 'elysia'
import {
  FindPlacesModelSchema,
  GeneralRequestErrorSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { NearestPlaceModel } from './model'

export const nearestPlace = new Elysia()
  .model({
    FindPlacesModel: FindPlacesModelSchema,
    GeneralRequestError: GeneralRequestErrorSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/nearest_place', ({ query }) => { throw new Error('Not implemented') }, {
    query: NearestPlaceModel.nearest_place_nearest_place_getQuery,
    response: {
      200: 'FindPlacesModel',
      400: 'GeneralRequestError',
      402: 'GeneralRequestError',
      403: 'GeneralRequestError',
      422: 'HTTPValidationError',
      429: 'GeneralRequestError',
    },
    detail: {
      tags: ['Location endpoints'],
      summary: 'Returns the nearest named location for a given GPS coordinates.',
      description:
        '## Search for nearest place by coordinates\n\nYou can use this endpoint to find the nearest place from given coordinates.\n\n*Note: If you specify coordinates of a secluded place (e.g. middle of the ocean), the nearest point can be very far from the coordinates.*\n',
      operationId: 'nearest_place_nearest_place_get',
      security: [{ APIKeyHeader: [] }],
    },
  })
