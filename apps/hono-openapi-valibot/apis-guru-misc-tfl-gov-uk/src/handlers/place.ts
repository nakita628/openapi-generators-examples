import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointSchema)),
            },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesStopPointSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesStopPointSchema)) },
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
      v.partial(
        v.object({
          radius: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          categories: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          includeChildren: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          type: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          activeOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          numberOfPlacesToReturn: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          'placeGeo.swLat': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          'placeGeo.swLon': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          'placeGeo.neLat': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          'placeGeo.neLon': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          'placeGeo.lat': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          'placeGeo.lon': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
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
    validator('param', v.object({ Postcode: v.string() })),
    validator(
      'query',
      v.object({
        postcode: v.string(),
        'postcodeInput.postcode': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
            ),
          ),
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
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceCategorySchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceCategorySchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceCategorySchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceCategorySchema)),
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
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceCategorySchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceCategorySchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceCategorySchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceCategorySchema)),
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
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)),
            },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all places that matches the given query',
      tags: ['Place'],
    }),
    validator(
      'query',
      v.object({
        name: v.string(),
        types: v.optional(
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
    '/Place/Type/:types',
    describeRoute({
      deprecated: false,
      operationId: 'Place_GetByType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)),
            },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all places of a given type',
      tags: ['Place'],
    }),
    validator(
      'param',
      v.object({
        types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          activeOnly: v.pipe(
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
    '/Place/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Place_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)),
            },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the place with the given id.',
      tags: ['Place'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          includeChildren: v.pipe(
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
      v.object({
        type: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        Lat: v.string(),
        Lon: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        lat: v.string(),
        lon: v.string(),
        'location.lat': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        'location.lon': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        z: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        type: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        width: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        height: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        Lat: v.string(),
        Lon: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        lat: v.string(),
        lon: v.string(),
        'location.lat': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        'location.lon': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
