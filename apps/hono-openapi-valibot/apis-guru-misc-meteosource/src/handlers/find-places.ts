import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  FindPlacesModelSchema,
  GeneralRequestErrorSchema,
  HTTPValidationErrorSchema,
  LanguageSchema,
} from '../components'

export const findPlacesHandler = new Hono().get(
  '/find_places',
  describeRoute({
    description:
      '## Search for places\n\nYou can use this endpoint to obtain `place_id` of the location you want, to be used in `point` endpoint.\nThe response also contains detailed information about the location, such as coordinates, timezone and the country the place belongs to.\n\nUnlike the `/find_place_prefix` endpoint, complete words are required here. You can search for cities,\nmountains, lakes, countries, ZIP codes, etc. The response can contain multiple places, sorted by relevance.\nYou can then identify the one you want by coordinates, country, or the administrative area.\n',
    operationId: 'find_places_find_places_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(FindPlacesModelSchema)) } },
        description: 'Successful Response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(GeneralRequestErrorSchema) } },
        description: 'Error in passed parameter.',
      },
      '402': {
        content: { 'application/json': { schema: resolver(GeneralRequestErrorSchema) } },
        description: 'Maximum requests per day limit exceeded.',
      },
      '403': {
        content: { 'application/json': { schema: resolver(GeneralRequestErrorSchema) } },
        description: 'API key not not specified or invalid.',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
      '429': {
        content: { 'application/json': { schema: resolver(GeneralRequestErrorSchema) } },
        description: 'Maximum requests per minute limit exceeded.',
      },
    },
    security: [{ APIKeyHeader: [] }],
    summary: 'Search for places. Complete words required.',
    tags: ['Location endpoints'],
  }),
  validator(
    'query',
    v.object({
      text: v.pipe(v.string(), v.description('Place name or ZIP code')),
      language: v.pipe(
        v.optional(LanguageSchema, 'en'),
        v.description(
          'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
        ),
      ),
      key: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
