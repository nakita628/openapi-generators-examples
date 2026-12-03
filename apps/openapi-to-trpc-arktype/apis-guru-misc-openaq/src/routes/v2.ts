import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CitiesOrderSchema,
  CountriesOrderSchema,
  EntityTypesSchema,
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

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Averages: t.procedure
    .input(
      type({
        'date_from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'date_to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'parameter_id?': 'number.integer',
        'parameter?': type('number.integer > 0 & number.integer <= 2147483647 | string').array(),
        'unit?': 'string[]',
        'project_id?': 'number.integer',
        'project?': type('number.integer > 0 & number.integer <= 2147483647 | string').array(),
        'country_id?': type('string')
          .and(/[a-zA-Z][a-zA-Z]/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        'country?': type(
          type('string')
            .and(/[a-zA-Z][a-zA-Z]/)
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        )
          .array()
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        'limit?': type('number.integer > 0 & number.integer <= 100000').describe(
          'Change the number of results returned.',
        ),
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Define sort order.'),
        spatial: SpatialSchema,
        temporal: TemporalSchema,
        'location?': 'string[]',
        'group?': 'boolean',
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Cities: t.procedure
    .input(
      type({
        'limit?': type('number.integer > 0 & number.integer <= 100000').describe(
          'Change the number of results returned.',
        ),
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Define sort order.'),
        'country_id?': type('string')
          .and(/[a-zA-Z][a-zA-Z]/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        'country?': type(
          type('string')
            .and(/[a-zA-Z][a-zA-Z]/)
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        )
          .array()
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        'city?': type('string[]').describe(
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        ),
        'order_by?': CitiesOrderSchema.describe('Order by a field'),
        'entity?': 'string',
      }),
    )
    .output(OpenAQCitiesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Countries: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Define sort order.'),
        'country_id?': type('string')
          .and(/[a-zA-Z][a-zA-Z]/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        'country?': type(
          type('string')
            .and(/[a-zA-Z][a-zA-Z]/)
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        )
          .array()
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        'order_by?': CountriesOrderSchema,
      }),
    )
    .output(OpenAQCountriesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CountriesCountryId: t.procedure
    .input(
      type({
        country_id: type('string')
          .and(/[a-zA-Z][a-zA-Z]/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        'limit?': 'number.integer',
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Define sort order.'),
        'country?': type(
          type('string')
            .and(/[a-zA-Z][a-zA-Z]/)
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        )
          .array()
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        'order_by?': CountriesOrderSchema,
      }),
    )
    .output(OpenAQCountriesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Latest: t.procedure
    .input(
      type({
        'limit?': type('number.integer > 0 & number.integer <= 100000').describe(
          'Change the number of results returned.',
        ),
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Sort Direction'),
        'has_geo?': 'boolean',
        'parameter_id?': 'number.integer',
        'parameter?': type('number.integer > 0 & number.integer <= 2147483647 | string').array(),
        'unit?': 'string[]',
        'coordinates?': type('string').and(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/),
        'radius?': 'number.integer > 0 & number.integer <= 100000',
        'country_id?': type('string')
          .and(/[a-zA-Z][a-zA-Z]/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        'country?': type(
          type('string')
            .and(/[a-zA-Z][a-zA-Z]/)
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        )
          .array()
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        'city?': type('string[]').describe(
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        ),
        'location_id?': 'number.integer',
        'location?': type('number.integer | string').array(),
        'order_by?': LocationsOrderSchema.describe('Order by a field'),
        'isMobile?': type('boolean').describe('Location is mobile'),
        'isAnalysis?': type('boolean').describe(
          'Data is the product of a previous analysis/aggregation and not raw measurements',
        ),
        'sourceName?': type('string[]').describe('Name of the data source'),
        'entity?': EntityTypesSchema.describe('Source entity type.'),
        'sensorType?': SensorTypesSchema.describe('Type of Sensor'),
        'modelName?': type('string[]').describe('Model Name of Sensor'),
        'manufacturerName?': type('string[]').describe('Manufacturer of Sensor'),
        'dumpRaw?': 'boolean',
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LatestLocationId: t.procedure
    .input(
      type({
        location_id: 'number.integer',
        'limit?': type('number.integer > 0 & number.integer <= 100000').describe(
          'Change the number of results returned.',
        ),
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Sort Direction'),
        'has_geo?': 'boolean',
        'parameter_id?': 'number.integer',
        'parameter?': type('number.integer > 0 & number.integer <= 2147483647 | string').array(),
        'unit?': 'string[]',
        'coordinates?': type('string').and(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/),
        'radius?': 'number.integer > 0 & number.integer <= 100000',
        'country_id?': type('string')
          .and(/[a-zA-Z][a-zA-Z]/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        'country?': type(
          type('string')
            .and(/[a-zA-Z][a-zA-Z]/)
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        )
          .array()
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        'city?': type('string[]').describe(
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        ),
        'location?': type('number.integer | string').array(),
        'order_by?': LocationsOrderSchema.describe('Order by a field'),
        'isMobile?': type('boolean').describe('Location is mobile'),
        'isAnalysis?': type('boolean').describe(
          'Data is the product of a previous analysis/aggregation and not raw measurements',
        ),
        'sourceName?': type('string[]').describe('Name of the data source'),
        'entity?': EntityTypesSchema.describe('Source entity type.'),
        'sensorType?': SensorTypesSchema.describe('Type of Sensor'),
        'modelName?': type('string[]').describe('Model Name of Sensor'),
        'manufacturerName?': type('string[]').describe('Manufacturer of Sensor'),
        'dumpRaw?': 'boolean',
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Locations: t.procedure
    .input(
      type({
        'limit?': type('number.integer > 0 & number.integer <= 100000').describe(
          'Change the number of results returned.',
        ),
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Sort Direction'),
        'has_geo?': 'boolean',
        'parameter_id?': 'number.integer',
        'parameter?': type('number.integer > 0 & number.integer <= 2147483647 | string').array(),
        'unit?': 'string[]',
        'coordinates?': type('string').and(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/),
        'radius?': 'number.integer > 0 & number.integer <= 100000',
        'country_id?': type('string')
          .and(/[a-zA-Z][a-zA-Z]/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        'country?': type(
          type('string')
            .and(/[a-zA-Z][a-zA-Z]/)
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        )
          .array()
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        'city?': type('string[]').describe(
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        ),
        'location_id?': 'number.integer',
        'location?': type('number.integer | string').array(),
        'order_by?': LocationsOrderSchema.describe('Order by a field'),
        'isMobile?': type('boolean').describe('Location is mobile'),
        'isAnalysis?': type('boolean').describe(
          'Data is the product of a previous analysis/aggregation and not raw measurements',
        ),
        'sourceName?': type('string[]').describe('Name of the data source'),
        'entity?': EntityTypesSchema.describe('Source entity type.'),
        'sensorType?': SensorTypesSchema.describe('Type of Sensor'),
        'modelName?': type('string[]').describe('Model Name of Sensor'),
        'manufacturerName?': type('string[]').describe('Manufacturer of Sensor'),
        'dumpRaw?': 'boolean',
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesMobileGeneralizedTilesJson: t.procedure.output(TileJSONSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LocationsTilesMobileGeneralizedZXYPbf: t.procedure
    .input(
      type({
        z: 'number.integer',
        x: 'number.integer',
        y: 'number.integer',
        'parameter?': 'number.integer | string',
        'location?': type('number.integer[]').describe('limit data to location id'),
        'lastUpdatedFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'lastUpdatedTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'isMobile?': 'boolean',
        'project?': 'number.integer',
        'isAnalysis?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesMobileTilesJson: t.procedure.output(TileJSONSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LocationsTilesMobileZXYPbf: t.procedure
    .input(
      type({
        z: 'number.integer',
        x: 'number.integer',
        y: 'number.integer',
        dateFrom: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        dateTo: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'parameter?': 'number.integer | string',
        'location?': type('number.integer[]').describe('limit data to location id'),
        'lastUpdatedFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'lastUpdatedTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'isMobile?': 'boolean',
        'project?': 'number.integer',
        'isAnalysis?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesTilesJson: t.procedure.output(TileJSONSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LocationsTilesViewer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LocationsTilesZXYPbf: t.procedure
    .input(
      type({
        z: 'number.integer',
        x: 'number.integer',
        y: 'number.integer',
        'parameter?': 'number.integer | string',
        'location?': type('number.integer[]').describe('limit data to location id'),
        'lastUpdatedFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'lastUpdatedTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'isMobile?': 'boolean',
        'project?': 'number.integer',
        'isAnalysis?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationId: t.procedure
    .input(
      type({
        location_id: 'number.integer',
        'limit?': type('number.integer > 0 & number.integer <= 100000').describe(
          'Change the number of results returned.',
        ),
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Sort Direction'),
        'has_geo?': 'boolean',
        'parameter_id?': 'number.integer',
        'parameter?': type('number.integer > 0 & number.integer <= 2147483647 | string').array(),
        'unit?': 'string[]',
        'coordinates?': type('string').and(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/),
        'radius?': 'number.integer > 0 & number.integer <= 100000',
        'country_id?': type('string')
          .and(/[a-zA-Z][a-zA-Z]/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        'country?': type(
          type('string')
            .and(/[a-zA-Z][a-zA-Z]/)
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        )
          .array()
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        'city?': type('string[]').describe(
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        ),
        'location?': type('number.integer | string').array(),
        'order_by?': LocationsOrderSchema.describe('Order by a field'),
        'isMobile?': type('boolean').describe('Location is mobile'),
        'isAnalysis?': type('boolean').describe(
          'Data is the product of a previous analysis/aggregation and not raw measurements',
        ),
        'sourceName?': type('string[]').describe('Name of the data source'),
        'entity?': EntityTypesSchema.describe('Source entity type.'),
        'sensorType?': SensorTypesSchema.describe('Type of Sensor'),
        'modelName?': type('string[]').describe('Model Name of Sensor'),
        'manufacturerName?': type('string[]').describe('Manufacturer of Sensor'),
        'dumpRaw?': 'boolean',
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Manufacturers: t.procedure.output(OpenAQResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Measurements: t.procedure
    .input(
      type({
        'format?': 'string',
        'date_from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'date_to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'limit?': type('number.integer > 0 & number.integer <= 100000').describe(
          'Change the number of results returned.',
        ),
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema,
        'has_geo?': 'boolean',
        'parameter_id?': 'number.integer',
        'parameter?': type('number.integer > 0 & number.integer <= 2147483647 | string').array(),
        'unit?': 'string[]',
        'coordinates?': type('string').and(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/),
        'radius?': 'number.integer > 0 & number.integer <= 100000',
        'country_id?': type('string')
          .and(/[a-zA-Z][a-zA-Z]/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        'country?': type(
          type('string')
            .and(/[a-zA-Z][a-zA-Z]/)
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        )
          .array()
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        'city?': type('string[]').describe(
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        ),
        'location_id?': 'number.integer',
        'location?': type('number.integer | string').array(),
        'order_by?': MeasOrderSchema,
        'isMobile?': 'boolean',
        'isAnalysis?': 'boolean',
        'project?': 'number.integer',
        'entity?': EntityTypesSchema,
        'sensorType?': SensorTypesSchema,
        'value_from?': 'number',
        'value_to?': 'number',
        'include_fields?': 'string',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Models: t.procedure.output(OpenAQResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Parameters: t.procedure
    .input(
      type({
        'limit?': type('number.integer > 0 & number.integer <= 100000').describe(
          'Change the number of results returned.',
        ),
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Define sort order.'),
        'sourceName?': 'string[]',
        'sourceId?': 'number.integer[]',
        'sourceSlug?': 'string[]',
        'order_by?': 'string | string | string',
      }),
    )
    .output(OpenAQParametersResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Projects: t.procedure
    .input(
      type({
        'country_id?': type('string')
          .and(/[a-zA-Z][a-zA-Z]/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        'country?': type(
          type('string')
            .and(/[a-zA-Z][a-zA-Z]/)
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        )
          .array()
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        'limit?': type('number.integer > 0 & number.integer <= 100000').describe(
          'Change the number of results returned.',
        ),
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Define sort order.'),
        'parameter_id?': 'number.integer',
        'parameter?': type('number.integer > 0 & number.integer <= 2147483647 | string').array(),
        'unit?': 'string[]',
        'project_id?': 'number.integer',
        'project?': type('number.integer > 0 & number.integer <= 2147483647 | string').array(),
        'order_by?': ProjectsOrderSchema,
        'isMobile?': 'boolean',
        'isAnalysis?': 'boolean',
        'entity?': 'string',
        'sensorType?': 'string',
        'sourceName?': 'string[]',
      }),
    )
    .output(OpenAQProjectsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectId: t.procedure
    .input(
      type({
        project_id: 'number.integer',
        'country_id?': type('string')
          .and(/[a-zA-Z][a-zA-Z]/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        'country?': type(
          type('string')
            .and(/[a-zA-Z][a-zA-Z]/)
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        )
          .array()
          .describe(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        'limit?': type('number.integer > 0 & number.integer <= 100000').describe(
          'Change the number of results returned.',
        ),
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Define sort order.'),
        'parameter_id?': 'number.integer',
        'parameter?': type('number.integer > 0 & number.integer <= 2147483647 | string').array(),
        'unit?': 'string[]',
        'project?': type('number.integer > 0 & number.integer <= 2147483647 | string').array(),
        'order_by?': ProjectsOrderSchema,
        'isMobile?': 'boolean',
        'isAnalysis?': 'boolean',
        'entity?': 'string',
        'sensorType?': 'string',
        'sourceName?': 'string[]',
      }),
    )
    .output(OpenAQProjectsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Sources: t.procedure
    .input(
      type({
        'limit?': type('number.integer > 0 & number.integer <= 100000').describe(
          'Change the number of results returned.',
        ),
        'page?': type('number.integer > 0 & number.integer <= 6000').describe(
          'Paginate through results.',
        ),
        'offset?': 'number.integer >= 0 & number.integer <= 10000',
        'sort?': SortSchema.describe('Define sort order.'),
        'sourceName?': 'string[]',
        'sourceId?': 'number.integer[]',
        'sourceSlug?': 'string[]',
        'order_by?': SourcesOrderSchema,
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SourcesReadmeSlug: t.procedure
    .input(type({ slug: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Summary: t.procedure.output(OpenAQResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
