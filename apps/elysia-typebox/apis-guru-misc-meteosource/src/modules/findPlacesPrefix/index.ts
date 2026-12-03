import { Elysia } from 'elysia'
import {
  FindPlacesModelSchema,
  GeneralRequestErrorSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { FindPlacesPrefixModel } from './model'

export const findPlacesPrefix = new Elysia()
  .model({
    FindPlacesModel: FindPlacesModelSchema,
    GeneralRequestError: GeneralRequestErrorSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/find_places_prefix', ({ query }) => { throw new Error('Not implemented') }, {
    query: FindPlacesPrefixModel.find_places_prefix_find_places_prefix_getQuery,
    response: {
      200: FindPlacesPrefixModel.find_places_prefix_find_places_prefix_getResponse200,
      400: 'GeneralRequestError',
      402: 'GeneralRequestError',
      403: 'GeneralRequestError',
      422: 'HTTPValidationError',
      429: 'GeneralRequestError',
    },
    detail: {
      tags: ['Location endpoints'],
      summary: 'Prefix search for places. Useful for autocomplete forms.',
      description:
        '## Search for places by prefix\n\nYou can use this endpoint to obtain `place_id` of the location you want, to be used in `point` endpoint. The response also contains detailed information about the location, such as coordinates, timezone and the country the place belongs to.\n\nUnlike the `/find_places` endpoint, you should only specify the prefix of the place you are looking for. This is particularly useful for autocomplete forms. You can search for cities, mountains, lakes, countries, ZIP codes, etc. The response can contain multiple places, sorted by relevance. You can then identify the one you want by coordinates, country, or the administrative area.\n',
      operationId: 'find_places_prefix_find_places_prefix_get',
      security: [{ APIKeyHeader: [] }],
    },
  })
