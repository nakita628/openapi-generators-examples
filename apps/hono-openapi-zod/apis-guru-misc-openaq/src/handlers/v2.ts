import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CitiesOrderSchema,
  CountriesOrderSchema,
  EntityTypesSchema,
  HTTPValidationErrorSchema,
  LocationsOrderSchema,
  MeasOrderSchema,
  OpenAQCitiesResultSchema,
  OpenAQCountriesResultSchema,
  OpenAQParametersResultSchema,
  OpenAQProjectsResultSchema,
  OpenAQResultSchema,
  ProjectsOrderSchema,
  SensorTypesSchema,
  SortSchema,
  SourcesOrderSchema,
  SpatialSchema,
  TemporalSchema,
  TileJSONSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/averages',
    describeRoute({
      operationId: 'averages_v2_get_v2_averages_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Averages V2 Get',
      tags: ['v2'],
    }),
    validator(
      'query',
      z.object({
        date_from: z
          .union([z.iso.datetime({ offset: true }), z.iso.date()])
          .default('2000-01-01T00:00:00+00:00')
          .exactOptional(),
        date_to: z
          .union([z.iso.datetime({ offset: true }), z.iso.date()])
          .default('2021-08-23T09:48:00+00:00')
          .exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parameter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().positive().max(2147483647),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        unit: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().positive().max(2147483647),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2)
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          })
          .exactOptional(),
        country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/[a-zA-Z][a-zA-Z]/)
                .length(2),
            ),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc')
          .meta({ description: 'Define sort order.' })
          .exactOptional(),
        spatial: SpatialSchema,
        temporal: TemporalSchema,
        location: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        group: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cities',
    describeRoute({
      operationId: 'cities_get_v2_cities_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQCitiesResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Provides a simple listing of cities within the platform',
      tags: ['v2'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2)
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          })
          .exactOptional(),
        country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/[a-zA-Z][a-zA-Z]/)
                .length(2),
            ),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          })
          .exactOptional(),
        order_by: CitiesOrderSchema.default('city')
          .meta({ description: 'Order by a field' })
          .exactOptional(),
        entity: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/countries',
    describeRoute({
      operationId: 'countries_get_v2_countries_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQCountriesResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Countries Get',
      tags: ['v2'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(200)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2)
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          })
          .exactOptional(),
        country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/[a-zA-Z][a-zA-Z]/)
                .length(2),
            ),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        order_by: CountriesOrderSchema.default('country').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/countries/:country_id',
    describeRoute({
      operationId: 'countries_get_v2_countries__country_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQCountriesResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Countries Get',
      tags: ['v2'],
    }),
    validator(
      'param',
      z.object({
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(200)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/[a-zA-Z][a-zA-Z]/)
                .length(2),
            ),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        order_by: CountriesOrderSchema.default('country').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/latest',
    describeRoute({
      operationId: 'latest_get_v2_latest_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Latest Get',
      tags: ['v2'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parameter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().positive().max(2147483647),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        unit: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        coordinates: z
          .string()
          .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(1000)
          .exactOptional(),
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2)
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          })
          .exactOptional(),
        country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/[a-zA-Z][a-zA-Z]/)
                .length(2),
            ),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          })
          .exactOptional(),
        location_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        location: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        order_by: LocationsOrderSchema.default('lastUpdated')
          .meta({ description: 'Order by a field' })
          .exactOptional(),
        isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
        isAnalysis: z
          .stringbool()
          .meta({
            description:
              'Data is the product of a previous analysis/aggregation and not raw measurements',
          })
          .exactOptional(),
        sourceName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Name of the data source' })
          .exactOptional(),
        entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
        sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
        modelName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Model Name of Sensor' })
          .exactOptional(),
        manufacturerName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Manufacturer of Sensor' })
          .exactOptional(),
        dumpRaw: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/latest/:location_id',
    describeRoute({
      operationId: 'latest_get_v2_latest__location_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Latest Get',
      tags: ['v2'],
    }),
    validator(
      'param',
      z.object({
        location_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parameter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().positive().max(2147483647),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        unit: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        coordinates: z
          .string()
          .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(1000)
          .exactOptional(),
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2)
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          })
          .exactOptional(),
        country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/[a-zA-Z][a-zA-Z]/)
                .length(2),
            ),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          })
          .exactOptional(),
        location: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        order_by: LocationsOrderSchema.default('lastUpdated')
          .meta({ description: 'Order by a field' })
          .exactOptional(),
        isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
        isAnalysis: z
          .stringbool()
          .meta({
            description:
              'Data is the product of a previous analysis/aggregation and not raw measurements',
          })
          .exactOptional(),
        sourceName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Name of the data source' })
          .exactOptional(),
        entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
        sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
        modelName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Model Name of Sensor' })
          .exactOptional(),
        manufacturerName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Manufacturer of Sensor' })
          .exactOptional(),
        dumpRaw: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations',
    describeRoute({
      operationId: 'locations_get_v2_locations_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Locations Get',
      tags: ['v2'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parameter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().positive().max(2147483647),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        unit: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        coordinates: z
          .string()
          .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(1000)
          .exactOptional(),
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2)
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          })
          .exactOptional(),
        country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/[a-zA-Z][a-zA-Z]/)
                .length(2),
            ),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          })
          .exactOptional(),
        location_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        location: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        order_by: LocationsOrderSchema.default('lastUpdated')
          .meta({ description: 'Order by a field' })
          .exactOptional(),
        isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
        isAnalysis: z
          .stringbool()
          .meta({
            description:
              'Data is the product of a previous analysis/aggregation and not raw measurements',
          })
          .exactOptional(),
        sourceName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Name of the data source' })
          .exactOptional(),
        entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
        sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
        modelName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Model Name of Sensor' })
          .exactOptional(),
        manufacturerName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Manufacturer of Sensor' })
          .exactOptional(),
        dumpRaw: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/tiles/mobile-generalized/tiles.json',
    describeRoute({
      operationId: 'mobilegentilejson_v2_locations_tiles_mobile_generalized_tiles_json_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TileJSONSchema) } },
          description: 'Return a tilejson',
        },
      },
      summary: 'Mobilegentilejson',
      tags: ['v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/tiles/mobile-generalized/:z/:x/:y.pbf',
    describeRoute({
      operationId: 'get_mobilegentile_v2_locations_tiles_mobile_generalized__z___x___y__pbf_get',
      responses: {
        '200': { content: { 'application/x-protobuf': {} }, description: 'Successful Response' },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Get Mobilegentile',
      tags: ['v2'],
    }),
    validator(
      'param',
      z.object({
        z: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        parameter: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ])
          .exactOptional(),
        location: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({ description: 'limit data to location id' })
          .exactOptional(),
        lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        isMobile: z.stringbool().exactOptional(),
        project: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        isAnalysis: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/tiles/mobile/tiles.json',
    describeRoute({
      operationId: 'mobiletilejson_v2_locations_tiles_mobile_tiles_json_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TileJSONSchema) } },
          description: 'Return a tilejson',
        },
      },
      summary: 'Mobiletilejson',
      tags: ['v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/tiles/mobile/:z/:x/:y.pbf',
    describeRoute({
      operationId: 'get_mobiletile_v2_locations_tiles_mobile__z___x___y__pbf_get',
      responses: {
        '200': { content: { 'application/x-protobuf': {} }, description: 'Successful Response' },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Get Mobiletile',
      tags: ['v2'],
    }),
    validator(
      'param',
      z.object({
        z: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        dateFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
        dateTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
        parameter: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ])
          .exactOptional(),
        location: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({ description: 'limit data to location id' })
          .exactOptional(),
        lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        isMobile: z.stringbool().exactOptional(),
        project: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        isAnalysis: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/tiles/tiles.json',
    describeRoute({
      operationId: 'tilejson_v2_locations_tiles_tiles_json_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TileJSONSchema) } },
          description: 'Return a tilejson',
        },
      },
      summary: 'Tilejson',
      tags: ['v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/tiles/viewer',
    describeRoute({
      operationId: 'demo_v2_locations_tiles_viewer_get',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(z.string()) } },
          description: 'Successful Response',
        },
      },
      summary: 'Demo',
      tags: ['v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/tiles/:z/:x/:y.pbf',
    describeRoute({
      operationId: 'get_tile_v2_locations_tiles__z___x___y__pbf_get',
      responses: {
        '200': { content: { 'application/x-protobuf': {} }, description: 'Successful Response' },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Get Tile',
      tags: ['v2'],
    }),
    validator(
      'param',
      z.object({
        z: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        parameter: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ])
          .exactOptional(),
        location: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({ description: 'limit data to location id' })
          .exactOptional(),
        lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        isMobile: z.stringbool().exactOptional(),
        project: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        isAnalysis: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id',
    describeRoute({
      operationId: 'locations_get_v2_locations__location_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Locations Get',
      tags: ['v2'],
    }),
    validator(
      'param',
      z.object({
        location_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parameter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().positive().max(2147483647),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        unit: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        coordinates: z
          .string()
          .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(1000)
          .exactOptional(),
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2)
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          })
          .exactOptional(),
        country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/[a-zA-Z][a-zA-Z]/)
                .length(2),
            ),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          })
          .exactOptional(),
        location: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        order_by: LocationsOrderSchema.default('lastUpdated')
          .meta({ description: 'Order by a field' })
          .exactOptional(),
        isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
        isAnalysis: z
          .stringbool()
          .meta({
            description:
              'Data is the product of a previous analysis/aggregation and not raw measurements',
          })
          .exactOptional(),
        sourceName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Name of the data source' })
          .exactOptional(),
        entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
        sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
        modelName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Model Name of Sensor' })
          .exactOptional(),
        manufacturerName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Manufacturer of Sensor' })
          .exactOptional(),
        dumpRaw: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/manufacturers',
    describeRoute({
      operationId: 'mfr_get_v2_manufacturers_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQResultSchema) } },
          description: 'Successful Response',
        },
      },
      summary: 'Mfr Get',
      tags: ['v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/measurements',
    describeRoute({
      operationId: 'measurements_get_v2_measurements_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Measurements Get',
      tags: ['v2'],
    }),
    validator(
      'query',
      z.object({
        format: z.string().exactOptional(),
        date_from: z
          .union([z.iso.datetime({ offset: true }), z.iso.date()])
          .default('2000-01-01T00:00:00+00:00')
          .exactOptional(),
        date_to: z
          .union([z.iso.datetime({ offset: true }), z.iso.date()])
          .default('2021-08-23T09:48:00+00:00')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parameter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().positive().max(2147483647),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        unit: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        coordinates: z
          .string()
          .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(1000)
          .exactOptional(),
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2)
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          })
          .exactOptional(),
        country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/[a-zA-Z][a-zA-Z]/)
                .length(2),
            ),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          })
          .exactOptional(),
        location_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        location: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        order_by: MeasOrderSchema.default('datetime').exactOptional(),
        isMobile: z.stringbool().exactOptional(),
        isAnalysis: z.stringbool().exactOptional(),
        project: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        entity: EntityTypesSchema.exactOptional(),
        sensorType: SensorTypesSchema.exactOptional(),
        value_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        value_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include_fields: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/models',
    describeRoute({
      operationId: 'model_get_v2_models_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQResultSchema) } },
          description: 'Successful Response',
        },
      },
      summary: 'Model Get',
      tags: ['v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/parameters',
    describeRoute({
      operationId: 'parameters_get_v2_parameters_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQParametersResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Parameters Get',
      tags: ['v2'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        sourceName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sourceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        sourceSlug: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.union([z.string(), z.string(), z.string()]).default('id').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects',
    describeRoute({
      operationId: 'projects_get_v2_projects_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQProjectsResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Projects Get',
      tags: ['v2'],
    }),
    validator(
      'query',
      z.object({
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2)
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          })
          .exactOptional(),
        country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/[a-zA-Z][a-zA-Z]/)
                .length(2),
            ),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parameter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().positive().max(2147483647),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        unit: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().positive().max(2147483647),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        order_by: ProjectsOrderSchema.default('lastUpdated').exactOptional(),
        isMobile: z.stringbool().exactOptional(),
        isAnalysis: z.stringbool().exactOptional(),
        entity: z.string().exactOptional(),
        sensorType: z.string().exactOptional(),
        sourceName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:project_id',
    describeRoute({
      operationId: 'projects_get_v2_projects__project_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQProjectsResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Projects Get',
      tags: ['v2'],
    }),
    validator(
      'param',
      z.object({
        project_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2)
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          })
          .exactOptional(),
        country: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/[a-zA-Z][a-zA-Z]/)
                .length(2),
            ),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parameter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().positive().max(2147483647),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        unit: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().positive().max(2147483647),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        order_by: ProjectsOrderSchema.default('lastUpdated').exactOptional(),
        isMobile: z.stringbool().exactOptional(),
        isAnalysis: z.stringbool().exactOptional(),
        entity: z.string().exactOptional(),
        sensorType: z.string().exactOptional(),
        sourceName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sources',
    describeRoute({
      operationId: 'sources_get_v2_sources_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQResultSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Sources Get',
      tags: ['v2'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        sourceName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sourceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        sourceSlug: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: SourcesOrderSchema.default('sourceName').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sources/readme/:slug',
    describeRoute({
      operationId: 'readme_get_v2_sources_readme__slug__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Readme Get',
      tags: ['v2'],
    }),
    validator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/summary',
    describeRoute({
      operationId: 'summary_get_v2_summary_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OpenAQResultSchema) } },
          description: 'Successful Response',
        },
      },
      summary: 'Summary Get',
      tags: ['v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
