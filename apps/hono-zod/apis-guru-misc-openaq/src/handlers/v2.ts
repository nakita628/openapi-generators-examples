import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CitiesOrderSchema,
  CountriesOrderSchema,
  EntityTypesSchema,
  LocationsOrderSchema,
  MeasOrderSchema,
  ProjectsOrderSchema,
  SensorTypesSchema,
  SortSchema,
  SourcesOrderSchema,
  SpatialSchema,
  TemporalSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/averages',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        location_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
  .get('/v2/locations/tiles/mobile-generalized/tiles.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/locations/tiles/mobile-generalized/:z/:x/:y.pbf',
    sValidator(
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
    sValidator(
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
  .get('/v2/locations/tiles/mobile/tiles.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/locations/tiles/mobile/:z/:x/:y.pbf',
    sValidator(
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
    sValidator(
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
  .get('/v2/locations/tiles/tiles.json', (c) => { throw new Error('Not implemented') })
  .get('/v2/locations/tiles/viewer', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/locations/tiles/:z/:x/:y.pbf',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        location_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
  .get('/v2/manufacturers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/measurements',
    sValidator(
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
  .get('/v2/models', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/parameters',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        project_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
  .get('/v2/sources/readme/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v2/summary', (c) => { throw new Error('Not implemented') })
