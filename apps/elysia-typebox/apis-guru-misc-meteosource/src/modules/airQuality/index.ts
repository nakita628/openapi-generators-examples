import { Elysia } from 'elysia'
import {
  AirQualityPointDataSchema,
  AirQualityPointHourlyDataSchema,
  GeneralRequestErrorSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { AirQualityModel } from './model'

export const airQuality = new Elysia()
  .model({
    AirQualityPointData: AirQualityPointDataSchema,
    AirQualityPointHourlyData: AirQualityPointHourlyDataSchema,
    GeneralRequestError: GeneralRequestErrorSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/air_quality', ({ query }) => { throw new Error('Not implemented') }, {
    query: AirQualityModel.air_quality_air_quality_getQuery,
    response: {
      200: 'AirQualityPointData',
      400: 'GeneralRequestError',
      402: 'GeneralRequestError',
      403: 'GeneralRequestError',
      422: 'HTTPValidationError',
      429: 'GeneralRequestError',
    },
    detail: {
      tags: ['Point weather'],
      summary: 'Returns air quality data for a single point (geographic name or GPS)',
      description:
        '## Air quality forecast for a single location\n\n### Location specification\nThe location of the weather data is the only parameter that is required and must be specified. There are two ways to do this:\n1. Specify the GPS coordinates of the location using the parameters `lat` and `lon`.\n2. **OR** specify the name of the place using the parameter `place_id`. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).\n\n### Notes\n* **For a detailed description of variables, please consult ⚠️ <a href="https://www.meteosource.com/documentation#description_aq" target="_blank">description of variables</a> ⚠️ in Documentation or `Schema` of the response (link next to Example value in the Responses section below).**\n* Do **not** make any assumptions about the number and ordering of the variables. New variables and sections may be introduced in the future. Always check the data are present before you try to use them.\n* The response contains an `Expires` header, which defines the point at which the API response will not change for the same request. We highly recommend using this to avoid unnecessary requests and **increase the performance of your app**.\n* Meteosource API supports HTTP compression. To enable it, simply add an `Accept-Encoding: gzip` header to your request.\n* When daylight saving time starts, one hourly record will be missing (typically `2:00:00 AM`). When daylight saving time ends, the hourly forecast will contain two records with duplicate times (typically `2:00:00 AM`).\n',
      operationId: 'air_quality_air_quality_get',
      security: [{ APIKeyHeader: [] }],
    },
  })
