import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPlaceCategorySchema,
  TflApiPresentationEntitiesStopPointSchema,
} from '../components'

export const placeHandler = new Hono()
  .get(
    '/Place',
    describeRoute({
      deprecated: false,
      operationId: 'Place_GetByGeo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointSchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the places that lie within a geographic region. The geographic region of interest can either be specified\r\n            by using a lat/lon geo-point and a radius in metres to return places within the locus defined by the lat/lon of\r\n            its centre or alternatively, by the use of a bounding box defined by the lat/lon of its north-west and south-east corners.\r\n            Optionally filters on type and can strip properties for a smaller payload.',
      tags: ['Place'],
    }),
    validator(
      'query',
      type({
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'categories?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeChildren?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'activeOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'numberOfPlacesToReturn?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'placeGeo.swLat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'placeGeo.swLon?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'placeGeo.neLat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'placeGeo.neLon?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'placeGeo.lat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'placeGeo.lon?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Place/Address/Streets/:Postcode',
    describeRoute({
      deprecated: false,
      operationId: 'Place_GetStreetsByPostCode',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the set of streets associated with a post code.',
      tags: ['Place'],
    }),
    validator('param', type({ Postcode: 'string' })),
    validator(
      'query',
      type({
        postcode: 'string',
        'postcodeInput.postcode?': type('string').and(
          /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Place/Meta/Categories',
    describeRoute({
      deprecated: false,
      operationId: 'Place_MetaCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceCategorySchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceCategorySchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceCategorySchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceCategorySchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of all of the available place property categories and keys.',
      tags: ['Place'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Place/Meta/PlaceTypes',
    describeRoute({
      deprecated: false,
      operationId: 'Place_MetaPlaceTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceCategorySchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceCategorySchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceCategorySchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceCategorySchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of the available types of Place.',
      tags: ['Place'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Place/Search',
    describeRoute({
      deprecated: false,
      operationId: 'Place_Search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all places that matches the given query',
      tags: ['Place'],
    }),
    validator(
      'query',
      type({
        name: 'string',
        'types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Place/Type/:types',
    describeRoute({
      deprecated: false,
      operationId: 'Place_GetByType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all places of a given type',
      tags: ['Place'],
    }),
    validator(
      'param',
      type({
        types: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'query',
      type({
        'activeOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Place/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Place_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the place with the given id.',
      tags: ['Place'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'includeChildren?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Place/:type/At/:Lat/:Lon',
    describeRoute({
      deprecated: false,
      operationId: 'Place_GetAt',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets any places of the given type whose geography intersects the given latitude and longitude. In practice this means the Place\r\n            must be polygonal e.g. a BoroughBoundary.',
      tags: ['Place'],
    }),
    validator(
      'param',
      type({
        type: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        Lat: 'string',
        Lon: 'string',
      }),
    ),
    validator(
      'query',
      type({
        lat: 'string',
        lon: 'string',
        'location.lat': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'location.lon': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Place/:type/overlay/:z/:Lat/:Lon/:width/:height',
    describeRoute({
      deprecated: false,
      operationId: 'Place_GetOverlay',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the place overlay for a given set of co-ordinates and a given width/height.',
      tags: ['Place'],
    }),
    validator(
      'param',
      type({
        z: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        type: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        width: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        height: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        Lat: 'string',
        Lon: 'string',
      }),
    ),
    validator(
      'query',
      type({
        lat: 'string',
        lon: 'string',
        'location.lat': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'location.lon': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
