import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  _200Response,
  _400Response,
  _403Response,
  _405Response,
  _404596Response,
  _5XxResponse,
} from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/:versionNumber/additionalData.:ext',
    describeRoute({
      responses: {
        '200': {
          description:
            'OK: additional data were retrieved and the body of the response contains requested data.',
        },
        '400': {
          description:
            'Bad request: one or more parameters(i.e. geometries, ext) were incorrectly specified.',
        },
        '403': {
          description:
            'Permission, capacity, or authentication issues:\n  - Forbidden\n  - Not authorized\n  - Account inactive\n  - Account over queries per second limit\n  - Account over rate limit\n  - Rate limit exceeded',
        },
        '404': {
          description:
            'Not Found: the requested resource could not be found, but it may be available again in the future.',
        },
        '405': { description: 'Method Not Allowed: the client used a HTTP method other than GET.' },
        '408': { description: 'Request timeout.' },
        '414': { description: 'Requested uri is too long.' },
        '500': {
          description: 'An error occurred while processing the request. Please try again later.',
        },
        '502': { description: 'Internal network connectivity issue.' },
        '503': { description: 'Service currently unavailable.' },
        '504': {
          description:
            'Internal network connectivity issue or a request that has taken too long to complete.',
        },
        '596': { description: 'Service not found.' },
      },
      summary: 'Additional Data',
      tags: ['Additional Data'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        ext: "'json'",
      }),
    ),
    validator(
      'query',
      type({
        geometries: 'string',
        'geometriesZoom?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12,
              13,
              14,
              15,
              16,
              17,
              18,
              19,
              20,
              21,
              22,
            ),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/cS/:category.:ext',
    describeRoute({
      deprecated: true,
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Low Bandwith Category Search',
      tags: ['Search'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        category: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': 'string',
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'idxSet?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/categorySearch/:query.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Category Search',
      tags: ['Search'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': 'string',
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/geocode/:query.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Geocode',
      tags: ['Geocoding'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'storeResult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': 'string',
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/geometryFilter.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Geometry Filter',
      tags: ['Filters'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator('query', type({ geometryList: 'string', poiList: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/:versionNumber/geometryFilter.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Geometry Filter',
      tags: ['Filters'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'json',
      type({
        'geometryList?': type(
          type({
            'position?': 'string',
            'radius?': 'number.integer',
            'type?': 'string',
            'vertices?': 'string[]',
          }),
        ).array(),
        'poiList?': type(
          type({
            'address?': type({ 'freeformAddress?': 'string' }),
            'poi?': type({ 'name?': 'string' }),
            'position?': type({
              'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
              'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            }),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/geometrySearch/:query.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Geometry Search',
      tags: ['Search'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'geometryList?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'idxSet?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/:versionNumber/geometrySearch/:query.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Geometry Search',
      tags: ['Search'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'idxSet?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'geometryList?': type(
          type({
            'position?': 'string',
            'radius?': 'number.integer',
            'type?': 'string',
            'vertices?': 'string[]',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/nearbySearch/.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Nearby Search',
      tags: ['Search'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        lat: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        lon: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': 'string',
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50000'),
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'minFuzzyLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        'maxFuzzyLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        'idxSet?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/poiSearch/:query.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Points of Interest Search',
      tags: ['Search'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': 'string',
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/reverseGeocode/crossStreet/:position.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Cross Street lookup',
      tags: ['Reverse Geocoding'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        position: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'spatialKeys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'heading?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'language?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/reverseGeocode/:position.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Reverse Geocode',
      tags: ['Reverse Geocoding'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        position: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'spatialKeys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'returnSpeedLimit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'heading?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'number?': 'string',
        'returnRoadUse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'roadUse?': 'string',
        'callback?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/routedFilter/:position/:heading.:ext',
    describeRoute({
      deprecated: true,
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Routed Filter',
      tags: ['Filters'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        position: 'string',
        heading: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        poiList: 'string',
        'routingTimeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/:versionNumber/routedFilter/:position/:heading.:ext',
    describeRoute({
      deprecated: true,
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Routed Filter',
      tags: ['Filters'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        position: 'string',
        heading: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'routingTimeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'poiList?': type(
          type({
            'address?': type({ 'freeformAddress?': 'string' }),
            'poi?': type({ 'name?': 'string' }),
            'position?': type({
              'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
              'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            }),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/routedSearch/:query/:position/:heading.:ext',
    describeRoute({
      deprecated: true,
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Routed Search',
      tags: ['Search'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: 'string',
        position: 'string',
        heading: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'multiplier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'routingTimeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'idxSet?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/s/:query.:ext',
    describeRoute({
      deprecated: true,
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Low bandwith Search',
      tags: ['Search'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': 'string',
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'idxSet?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/search/:query.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Fuzzy Search',
      tags: ['Search'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': 'string',
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'minFuzzyLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        'maxFuzzyLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        'idxSet?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/:versionNumber/searchAlongRoute/:query.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Along Route Search',
      tags: ['Search'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        maxDetourTime: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 3600'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
      }),
    ),
    validator(
      'json',
      type({
        'route?': type({
          'points?': type(
            type({
              'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
              'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            }),
          ).array(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/structuredGeocode.:ext',
    describeRoute({
      responses: {
        '200': _200Response,
        '400': _400Response,
        '403': _403Response,
        '405': _405Response,
        '596': _404596Response,
        '5XX': _5XxResponse,
      },
      summary: 'Structured Geocode',
      tags: ['Geocoding'],
    }),
    validator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({
        countryCode: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'streetNumber?': 'string',
        'streetName?': 'string',
        'crossStreet?': 'string',
        'municipality?': 'string',
        'municipalitySubdivision?': 'string',
        'countryTertiarySubdivision?': 'string',
        'countrySecondarySubdivision?': 'string',
        'countrySubdivision?': 'string',
        'postalCode?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
