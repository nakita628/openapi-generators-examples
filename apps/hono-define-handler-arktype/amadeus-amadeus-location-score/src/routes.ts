import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const Error400Schema = type({
  'errors?': type(
    type({
      'code?': type('number.integer').describe(
        'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
      ),
      'detail?': type('string').describe(
        'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      ),
      'source?': type({
        'example?': type('string').describe(
          'A sample input to guide the user when resolving this issue',
        ),
        'parameter?': type('string').describe(
          'The key of the URI path or query parameter that caused the error',
        ),
        'pointer?': type('string').describe(
          'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
        ),
      }),
      'status?': type('number.integer').describe(
        'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
      ),
      'title?': type('string').describe(
        'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      ),
    }).describe('The Error Definition'),
  ).array(),
}).describe('A set of errors')

export type Error400 = typeof Error400Schema.infer

export const Error500Schema = type({
  'errors?': type(
    type({
      'code?': type('number.integer').describe(
        'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
      ),
      'detail?': type('string').describe(
        'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      ),
      'source?': type({
        'example?': type('string').describe(
          'A sample input to guide the user when resolving this issue',
        ),
        'parameter?': type('string').describe(
          'The key of the URI path or query parameter that caused the error',
        ),
        'pointer?': type('string').describe(
          'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
        ),
      }),
      'status?': type('number.integer').describe(
        'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
      ),
      'title?': type('string').describe(
        'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      ),
    }).describe('The Error Definition'),
  ).array(),
}).describe('A set of errors')

export type Error500 = typeof Error500Schema.infer

export const MetaSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Total number of object(s) retrieved'),
  'links?': type({ 'self?': type('string.url').describe('Link to the same page.') }).describe(
    'Links related to the returned object(s)',
  ),
}).describe('Meta information about the returned object(s) in "data"')

export type Meta = typeof MetaSchema.infer

export const WarningSchema = type({
  code: type('number.integer').describe(
    'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
  ),
  'detail?': type('string').describe(
    'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
  ),
  'source?': type({
    'example?': type('string').describe(
      'A sample input to guide the user when resolving this issu',
    ),
    'parameter?': type('string').describe(
      'The key of the URI path or query parameter that caused the error',
    ),
    'pointer?': type('string').describe(
      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
    ),
  }).describe('The Warning Source Definition'),
  title: type('string').describe(
    'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
  ),
}).describe('The Warning Definition')

export type Warning = typeof WarningSchema.infer

export const CategoryRatedAreasSchema = type(
  type({
    'categoryScores?': type({
      'nightLife?': type({
        'overall?': type('number').describe(
          'score of nigh life possibility from 0 (nothing to do at night) to 100 (many night activities to enjoy)',
        ),
      }).describe('night life category'),
      'restaurant?': type({
        'overall?': type('number').describe(
          'score of eating possibility from 0 (no place to eat) to 100 (many restaurants to enjoy)',
        ),
        'vegetarian?': type('number').describe(
          'score of vegetatian eating possibility from 0 (no place to eat vegetatian) to 100 (many restaurants to enjoy)',
        ),
      }).describe('restaurant category'),
      'shopping?': type({
        'luxury?': type('number').describe(
          'score of luxury shopping possibility from 0 (no luxury shop) to 100 (many luxury shops to enjoy)',
        ),
        'overall?': type('number').describe(
          'score of shopping possibility from 0 (no shop) to 100 (many shops to enjoy)',
        ),
      }).describe('shopping category'),
      'sight?': type({
        'beachAndPark?': type('number.integer').describe(
          'score of outdoor activity possibility from 0 (no outdoor spaces) to 100 (many parks or beaches to enjoy)',
        ),
        'historical?': type('number.integer').describe(
          'score of historical discovery possibility from 0 (no historical site) to 100 (many historical site to enjoy)',
        ),
        'overall?': type('number.integer').describe(
          'score of sight seeing possibility from 0 (nothing to see) to 100 (many sceneries to enjoy)',
        ),
      }).describe('sight category'),
    }).describe('category scoring of the location'),
    'geoCode?': type({
      'latitude?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-90)
        .atMost(90)
        .describe(
          'Latitude of the position expressed in decimal degrees (WSG 84), e.g. 6.244203. A positive value denotes northern hemisphere or the equator, and a negative value denotes southern hemisphere. The number of digits to represent the precision of the coordinate.',
        ),
      'longitude?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(-180)
        .atMost(180)
        .describe(
          'Longitude of the position expressed in decimal degrees (WSG 84), e.g. -75.581211. A positive value denotes east longitude or the prime meridian, and a negative value denotes west longitude.  The number of digits to represent the precision of the coordinate.',
        ),
    }).describe(
      'Geographic coordinates describing the position of any location on the surface of Earth',
    ),
    'radius?': type('number.integer').describe('Radius of the area in meters'),
  }),
)
  .and(
    type({ 'type?': type('string').describe('Type of the manipulatd resource') }).describe(
      'Identification of a specific version of a resource  ',
    ),
  )
  .describe('')

export type CategoryRatedAreas = typeof CategoryRatedAreasSchema.infer

export const getLocationAnalyticsCategoryRatedAreasHandler = defineHandler({
  query: {
    '~standard': type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CategoryRatedAreasSchema).array(),
      'meta?': MetaSchema,
      'warnings?': type(WarningSchema).array(),
    })['~standard'],
  },
})
