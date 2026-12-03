import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AirQualityPointDataSchema,
  GeneralRequestErrorSchema,
  HTTPValidationErrorSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const airQualityHandler = new Hono().get(
  '/air_quality',
  describeRoute({
    description:
      '## Air quality forecast for a single location\n\n### Location specification\nThe location of the weather data is the only parameter that is required and must be specified. There are two ways to do this:\n1. Specify the GPS coordinates of the location using the parameters `lat` and `lon`.\n2. **OR** specify the name of the place using the parameter `place_id`. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).\n\n### Notes\n* **For a detailed description of variables, please consult ⚠️ <a href="https://www.meteosource.com/documentation#description_aq" target="_blank">description of variables</a> ⚠️ in Documentation or `Schema` of the response (link next to Example value in the Responses section below).**\n* Do **not** make any assumptions about the number and ordering of the variables. New variables and sections may be introduced in the future. Always check the data are present before you try to use them.\n* The response contains an `Expires` header, which defines the point at which the API response will not change for the same request. We highly recommend using this to avoid unnecessary requests and **increase the performance of your app**.\n* Meteosource API supports HTTP compression. To enable it, simply add an `Accept-Encoding: gzip` header to your request.\n* When daylight saving time starts, one hourly record will be missing (typically `2:00:00 AM`). When daylight saving time ends, the hourly forecast will contain two records with duplicate times (typically `2:00:00 AM`).\n',
    operationId: 'air_quality_air_quality_get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AirQualityPointDataSchema)) },
        },
        description: 'Successful Response',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GeneralRequestErrorSchema)) },
        },
        description: 'Error in passed parameter.',
      },
      '402': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GeneralRequestErrorSchema)) },
        },
        description: 'Maximum requests per day limit exceeded.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GeneralRequestErrorSchema)) },
        },
        description: 'API key not not specified or invalid.',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
        description: 'Validation Error',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GeneralRequestErrorSchema)) },
        },
        description: 'Maximum requests per minute limit exceeded.',
      },
    },
    security: [{ APIKeyHeader: [] }],
    summary: 'Returns air quality data for a single point (geographic name or GPS)',
    tags: ['Point weather'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        place_id: Type.Optional(
          Type.String({
            description:
              'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
          }),
        ),
        lat: Type.Optional(
          Type.String({ description: 'Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4' }),
        ),
        lon: Type.Optional(
          Type.String({
            description: 'Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4',
          }),
        ),
        timezone: Type.Optional(
          Type.String({
            description:
              'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
          }),
        ),
        key: Type.Optional(
          Type.String({
            description:
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
