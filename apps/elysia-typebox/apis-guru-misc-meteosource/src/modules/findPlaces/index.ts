import { Elysia } from 'elysia'
import {
  FindPlacesModelSchema,
  GeneralRequestErrorSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { FindPlacesModel } from './model'

export const findPlaces = new Elysia()
  .model({
    FindPlacesModel: FindPlacesModelSchema,
    GeneralRequestError: GeneralRequestErrorSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/find_places', ({ query }) => { throw new Error('Not implemented') }, {
    query: FindPlacesModel.find_places_find_places_getQuery,
    response: {
      200: FindPlacesModel.find_places_find_places_getResponse200,
      400: 'GeneralRequestError',
      402: 'GeneralRequestError',
      403: 'GeneralRequestError',
      422: 'HTTPValidationError',
      429: 'GeneralRequestError',
    },
    detail: {
      tags: ['Location endpoints'],
      summary: 'Search for places. Complete words required.',
      description:
        '## Search for places\n\nYou can use this endpoint to obtain `place_id` of the location you want, to be used in `point` endpoint.\nThe response also contains detailed information about the location, such as coordinates, timezone and the country the place belongs to.\n\nUnlike the `/find_place_prefix` endpoint, complete words are required here. You can search for cities,\nmountains, lakes, countries, ZIP codes, etc. The response can contain multiple places, sorted by relevance.\nYou can then identify the one you want by coordinates, country, or the administrative area.\n',
      operationId: 'find_places_find_places_get',
      security: [{ APIKeyHeader: [] }],
    },
  })
