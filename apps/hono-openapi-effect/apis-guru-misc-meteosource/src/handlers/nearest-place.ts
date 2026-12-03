import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  FindPlacesModelSchema,
  GeneralRequestErrorSchema,
  HTTPValidationErrorSchema,
  LanguageSchema,
} from '../components'

export const nearestPlaceHandler = new Hono().get(
  '/nearest_place',
  describeRoute({
    description:
      '## Search for nearest place by coordinates\n\nYou can use this endpoint to find the nearest place from given coordinates.\n\n*Note: If you specify coordinates of a secluded place (e.g. middle of the ocean), the nearest point can be very far from the coordinates.*\n',
    operationId: 'nearest_place_nearest_place_get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FindPlacesModelSchema)),
          },
        },
        description: 'Successful Response',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GeneralRequestErrorSchema)),
          },
        },
        description: 'Error in passed parameter.',
      },
      '402': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GeneralRequestErrorSchema)),
          },
        },
        description: 'Maximum requests per day limit exceeded.',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GeneralRequestErrorSchema)),
          },
        },
        description: 'API key not not specified or invalid.',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
        description: 'Validation Error',
      },
      '429': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GeneralRequestErrorSchema)),
          },
        },
        description: 'Maximum requests per minute limit exceeded.',
      },
    },
    security: [{ APIKeyHeader: [] }],
    summary: 'Returns the nearest named location for a given GPS coordinates.',
    tags: ['Location endpoints'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        lat: Schema.String.annotate({
          description: 'Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4',
        }),
        lon: Schema.String.annotate({
          description: 'Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4',
        }),
        language: LanguageSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('en')),
        ).annotate({
          description:
            'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
        }),
        key: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
