import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        date_from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          '2000-01-01T00:00:00+00:00',
        ),
        date_to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          '2021-08-23T09:48:00+00:00',
        ),
        parameter_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(2147483647),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        unit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(2147483647),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        country_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            ),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'desc'), v.description('Define sort order.')),
        spatial: SpatialSchema,
        temporal: TemporalSchema,
        location: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        group: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cities',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        country_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            ),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        order_by: v.pipe(v.optional(CitiesOrderSchema, 'city'), v.description('Order by a field')),
        entity: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/countries',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        country_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            ),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        order_by: v.optional(CountriesOrderSchema, 'country'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/countries/:country_id',
    sValidator(
      'param',
      v.object({ country_id: v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)) }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        country: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            ),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        order_by: v.optional(CountriesOrderSchema, 'country'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/latest',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction')),
        has_geo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parameter_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(2147483647),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        unit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        coordinates: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
        ),
        radius: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        country_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            ),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        location_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        order_by: v.pipe(
          v.optional(LocationsOrderSchema, 'lastUpdated'),
          v.description('Order by a field'),
        ),
        isMobile: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Location is mobile'),
          ),
        ),
        isAnalysis: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Data is the product of a previous analysis/aggregation and not raw measurements',
            ),
          ),
        ),
        sourceName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Name of the data source'),
          ),
        ),
        entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
        sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
        modelName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Model Name of Sensor'),
          ),
        ),
        manufacturerName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Manufacturer of Sensor'),
          ),
        ),
        dumpRaw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/latest/:location_id',
    sValidator(
      'param',
      v.object({
        location_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction')),
        has_geo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parameter_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(2147483647),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        unit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        coordinates: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
        ),
        radius: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        country_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            ),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        order_by: v.pipe(
          v.optional(LocationsOrderSchema, 'lastUpdated'),
          v.description('Order by a field'),
        ),
        isMobile: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Location is mobile'),
          ),
        ),
        isAnalysis: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Data is the product of a previous analysis/aggregation and not raw measurements',
            ),
          ),
        ),
        sourceName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Name of the data source'),
          ),
        ),
        entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
        sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
        modelName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Model Name of Sensor'),
          ),
        ),
        manufacturerName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Manufacturer of Sensor'),
          ),
        ),
        dumpRaw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction')),
        has_geo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parameter_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(2147483647),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        unit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        coordinates: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
        ),
        radius: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        country_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            ),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        location_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        order_by: v.pipe(
          v.optional(LocationsOrderSchema, 'lastUpdated'),
          v.description('Order by a field'),
        ),
        isMobile: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Location is mobile'),
          ),
        ),
        isAnalysis: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Data is the product of a previous analysis/aggregation and not raw measurements',
            ),
          ),
        ),
        sourceName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Name of the data source'),
          ),
        ),
        entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
        sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
        modelName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Model Name of Sensor'),
          ),
        ),
        manufacturerName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Manufacturer of Sensor'),
          ),
        ),
        dumpRaw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/locations/tiles/mobile-generalized/tiles.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/locations/tiles/mobile-generalized/:z/:x/:y.pbf',
    sValidator(
      'param',
      v.object({
        z: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          parameter: v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.string(),
          ]),
          location: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description('limit data to location id'),
          ),
          lastUpdatedFrom: v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          lastUpdatedTo: v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          isMobile: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          project: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          isAnalysis: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/locations/tiles/mobile/tiles.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/locations/tiles/mobile/:z/:x/:y.pbf',
    sValidator(
      'param',
      v.object({
        z: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        dateFrom: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
        dateTo: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
        parameter: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.string(),
          ]),
        ),
        location: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description('limit data to location id'),
          ),
        ),
        lastUpdatedFrom: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
        ),
        lastUpdatedTo: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
        ),
        isMobile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        isAnalysis: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        z: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          parameter: v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.string(),
          ]),
          location: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description('limit data to location id'),
          ),
          lastUpdatedFrom: v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          lastUpdatedTo: v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          isMobile: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          project: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          isAnalysis: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id',
    sValidator(
      'param',
      v.object({
        location_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction')),
        has_geo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parameter_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(2147483647),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        unit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        coordinates: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
        ),
        radius: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        country_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            ),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        order_by: v.pipe(
          v.optional(LocationsOrderSchema, 'lastUpdated'),
          v.description('Order by a field'),
        ),
        isMobile: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Location is mobile'),
          ),
        ),
        isAnalysis: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Data is the product of a previous analysis/aggregation and not raw measurements',
            ),
          ),
        ),
        sourceName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Name of the data source'),
          ),
        ),
        entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
        sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
        modelName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Model Name of Sensor'),
          ),
        ),
        manufacturerName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Manufacturer of Sensor'),
          ),
        ),
        dumpRaw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/manufacturers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/measurements',
    sValidator(
      'query',
      v.object({
        format: v.optional(v.string()),
        date_from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          '2000-01-01T00:00:00+00:00',
        ),
        date_to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          '2021-08-23T09:48:00+00:00',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.optional(SortSchema, 'desc'),
        has_geo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parameter_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(2147483647),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        unit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        coordinates: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
        ),
        radius: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        country_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            ),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        location_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        order_by: v.optional(MeasOrderSchema, 'datetime'),
        isMobile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isAnalysis: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        entity: v.optional(EntityTypesSchema),
        sensorType: v.optional(SensorTypesSchema),
        value_from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        value_to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        include_fields: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/models', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/parameters',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        sourceName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sourceId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        sourceSlug: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.union([v.string(), v.string(), v.string()]), 'id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects',
    sValidator(
      'query',
      v.object({
        country_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            ),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        parameter_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(2147483647),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        unit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(2147483647),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        order_by: v.optional(ProjectsOrderSchema, 'lastUpdated'),
        isMobile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isAnalysis: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        entity: v.optional(v.string()),
        sensorType: v.optional(v.string()),
        sourceName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:project_id',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        country_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            ),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        parameter_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(2147483647),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        unit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(2147483647),
                ),
                v.string(),
              ]),
            ),
          ),
        ),
        order_by: v.optional(ProjectsOrderSchema, 'lastUpdated'),
        isMobile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isAnalysis: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        entity: v.optional(v.string()),
        sensorType: v.optional(v.string()),
        sourceName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sources',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        sourceName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sourceId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        sourceSlug: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(SourcesOrderSchema, 'sourceName'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/sources/readme/:slug', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v2/summary', (c) => { throw new Error('Not implemented') })
