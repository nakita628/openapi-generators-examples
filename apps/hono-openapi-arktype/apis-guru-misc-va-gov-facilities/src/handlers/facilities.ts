import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApiErrorSchema,
  FacilitiesResponseSchema,
  FacilityReadResponseSchema,
  GenericErrorSchema,
  GeoFacilitiesResponseSchema,
  GeoFacilityReadResponseSchema,
} from '../components'

export const facilitiesHandler = new Hono()
  .get(
    '/facilities',
    describeRoute({
      description:
        'Query facilities by bounding box, latitude and longitude, state, visn, or zip code. Bounding box is specified as four `bbox[]` parameters, long1, lat1, long2, lat2. (Relative order is unimportant.)\n\nA query by latitude and longitude returns all facilities in the system, sorted by distance from that location.\n\nAll location queries support filtering by facility type, available services, and mobile status.\n\nOne can also retrieve facilities by ID using a comma-separated list like `?ids=id1,id2`. When requesting multiple facilities by ID, the API will return as many results as it can find matches for, omitting IDs where there is no match. It will not return an HTTP error code if it is unable to match a requested ID. Clients may supply IDs up to the limit their HTTP client enforces for URI path lengths. (Usually 2048 characters.)\n\nResults are paginated. JSON responses include pagination information in the standard JSON API "links" and "meta" elements. \n\n### Parameter combinations\nYou may optionally specify `page` and `per_page` with any query. You must specify one of the following parameter combinations: \n\n- `bbox[]`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n- `ids`\n\n- `lat` and `long`, with the option of any combination of `ids`, `type`, `services[]`, or `mobile`\n\n- `state`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n- `visn`\n\n- `zip`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n Invalid combinations will return `400 Bad Request`.',
      operationId: 'getFacilitiesByLocation',
      responses: {
        '200': {
          content: {
            'application/geo+json': { schema: resolver(GeoFacilitiesResponseSchema) },
            'application/json': { schema: resolver(FacilitiesResponseSchema) },
            'application/vnd.geo+json': { schema: resolver(GeoFacilitiesResponseSchema) },
          },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Missing API token',
        },
        '403': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Invalid API token',
        },
        '406': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Requested format unacceptable',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'API rate limit exceeded',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Query facilities by location or IDs, with optional filters',
      tags: ['facilities'],
    }),
    validator(
      'query',
      type({
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'zip?': 'string',
        'state?': 'string',
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'long?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'bbox[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
            ).array(),
          ).and(type('unknown[] == 4')),
        ),
        'visn?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'type?': "'health' | 'cemetery' | 'benefits' | 'vet_center'",
        'services[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'mobile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/facilities/all',
    describeRoute({
      description:
        'Retrieve all available facilities in a single operation, formatted as either a GeoJSON FeatureCollection or as a CSV. Due to the complexity of the facility resource type, the CSV response contains a subset of available facility data - specifically it omits the available services, patient satisfaction, and patient wait time data.',
      operationId: 'getAllFacilities',
      responses: {
        '200': {
          content: {
            'application/geo+json': { schema: resolver(GeoFacilitiesResponseSchema) },
            'application/json': { schema: resolver(GeoFacilitiesResponseSchema) },
            'application/vnd.geo+json': { schema: resolver(GeoFacilitiesResponseSchema) },
            'text/csv': { schema: resolver(type('string')) },
          },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Missing API token',
        },
        '403': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Invalid API token',
        },
        '406': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Requested format unacceptable',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'API rate limit exceeded',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Bulk download information for all facilities',
      tags: ['facilities'],
    }),
    validator(
      'header',
      type({ accept: "'application/geo+json' | 'application/vnd.geo+json' | 'text/csv'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/facilities/:id',
    describeRoute({
      operationId: 'getFacilityById',
      responses: {
        '200': {
          content: {
            'application/geo+json': { schema: resolver(GeoFacilityReadResponseSchema) },
            'application/json': { schema: resolver(FacilityReadResponseSchema) },
            'application/vnd.geo+json': { schema: resolver(GeoFacilityReadResponseSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Bad request - invalid or missing query parameters',
        },
        '401': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Missing API token',
        },
        '403': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Invalid API token',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Facility not found',
        },
        '406': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Requested format unacceptable',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'API rate limit exceeded',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Retrieve a specific facility by ID',
      tags: ['facilities'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
