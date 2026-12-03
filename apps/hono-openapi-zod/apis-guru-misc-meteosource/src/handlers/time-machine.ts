import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GeneralRequestErrorSchema,
  HTTPValidationErrorSchema,
  TimeMachineTimeMachineSchema,
  UnitsSchema,
} from '../components'

export const timeMachineHandler = new Hono().get(
  '/time_machine',
  describeRoute({
    description:
      '## Actual weather data for a single location and day in the past\n\nThe output contains actual weather data for each day up to 8 years in the past, and long-term statistics of selected weather variables aggregated over 40 years.\n\n### Location specification\nThe location of the weather data must be specified. There are two ways to do this:\n1. Specify the GPS coordinates of the location using the parameters `lat` and `lon`.\n2. **OR** specify the name of the place using the parameter `place_id`. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).\n\n*Note: For mountains, it is usually better to specify the `place_id` rather than the `lat` and `lon`. When you use `place_id`, you are guaranteed to receive data for the precise elevation of the peak. When you specify the coordinates, the elevation can be less precise.*\n',
    operationId: 'time_machine_time_machine_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TimeMachineTimeMachineSchema) } },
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
    summary: 'Returns weather data for a single location and given day in the past',
    tags: ['Time machine - historical weather'],
  }),
  validator(
    'query',
    z.object({
      place_id: z
        .string()
        .meta({
          description:
            'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
        })
        .exactOptional(),
      lat: z
        .string()
        .meta({ description: 'Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4' })
        .exactOptional(),
      lon: z
        .string()
        .meta({ description: 'Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4' })
        .exactOptional(),
      date: z.iso
        .date()
        .meta({
          description:
            'The UTC day of the data in the past. Specify in `YYYY-MM-DD` format, e.g. `2021-08-24`.\n',
        }),
      timezone: z
        .string()
        .meta({
          description:
            'Timezone to be used for the date fields. If not specified, local timezone of the location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
        })
        .exactOptional(),
      units: UnitsSchema.default('auto')
        .meta({
          description:
            'Unit system to be used. The available values are:\n\n* `auto`: Select the system automatically, based on the forecast location.\n* `metric`: Metric (SI) units (`°C`, `mm/h`, `m/s`, `cm`, `km`, `hPa`).\n* `us`: Imperial units (`°F`, `in/h`, `mph`, `in`, `mi`, `Hg`).\n* `uk`: Same as ``metric``, except that visibility is in `miles` and wind speeds are in `mph`.\n* `ca`: Same as ``metric``, except that wind speeds are in `km/h` and pressure is in `kPa`.\n',
        })
        .exactOptional(),
      key: z
        .string()
        .meta({
          description:
            'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
