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
  OpenAQResultSchema,
  SensorTypesSchema,
  SortSchema,
  SourcesV1OrderSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/cities',
    describeRoute({
      operationId: 'cities_getv1_v1_cities_get',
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
      tags: ['v1'],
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
    '/v1/countries',
    describeRoute({
      operationId: 'countries_getv1_v1_countries_get',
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
      summary: 'Countries Getv1',
      tags: ['v1'],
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
    '/v1/countries/:country_id',
    describeRoute({
      operationId: 'countries_get_v1_countries__country_id__get',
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
      tags: ['v1'],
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
    '/v1/latest',
    describeRoute({
      operationId: 'latest_v1_get_v1_latest_get',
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
      summary: 'Latest V1 Get',
      tags: ['v1'],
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
    '/v1/latest/:location_id',
    describeRoute({
      operationId: 'latest_v1_get_v1_latest__location_id__get',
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
      summary: 'Latest V1 Get',
      tags: ['v1'],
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
    '/v1/locations',
    describeRoute({
      operationId: 'locationsv1_get_v1_locations_get',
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
      summary: 'Locationsv1 Get',
      tags: ['v1'],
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
    '/v1/locations/:location_id',
    describeRoute({
      operationId: 'locationsv1_get_v1_locations__location_id__get',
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
      summary: 'Locationsv1 Get',
      tags: ['v1'],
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
    '/v1/measurements',
    describeRoute({
      operationId: 'measurements_get_v1_v1_measurements_get',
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
      summary: 'Measurements Get V1',
      tags: ['v1'],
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
    '/v1/parameters',
    describeRoute({
      operationId: 'parameters_getv1_v1_parameters_get',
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
      summary: 'Parameters Getv1',
      tags: ['v1'],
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
    '/v1/sources',
    describeRoute({
      operationId: 'sources_v1_get_v1_sources_get',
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
      summary: 'Sources V1 Get',
      tags: ['v1'],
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
        name: z.string().exactOptional(),
        order_by: SourcesV1OrderSchema.default('name').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
