import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono()
  .get(
    '/search/:versionNumber/additionalData.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        ext: z.literal('json'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        geometries: z.string(),
        geometriesZoom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
              z.literal(15),
              z.literal(16),
              z.literal(17),
              z.literal(18),
              z.literal(19),
              z.literal(20),
              z.literal(21),
              z.literal(22),
            ]),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/cS/:category.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        category: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/categorySearch/:query.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/geocode/:query.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        storeResult: z.stringbool().default(false).exactOptional(),
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/geometryFilter.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator('query', z.object({ geometryList: z.string(), poiList: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/:versionNumber/geometryFilter.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          geometryList: z
            .array(
              z.object({
                position: z.string().exactOptional(),
                radius: z.int().exactOptional(),
                type: z.string().exactOptional(),
                vertices: z.array(z.string()).exactOptional(),
              }),
            )
            .exactOptional(),
          poiList: z
            .array(
              z.object({
                address: z.object({ freeformAddress: z.string().exactOptional() }).exactOptional(),
                poi: z.object({ name: z.string().exactOptional() }).exactOptional(),
                position: z
                  .object({ lat: z.float32().exactOptional(), lon: z.float32().exactOptional() })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              geometryList: [
                { position: '40.80558,-73.96548', radius: 100, type: 'CIRCLE' },
                {
                  type: 'POLYGON',
                  vertices: [
                    '37.7524152343544,-122.43576049804686',
                    '37.70660472542312,-122.43301391601562',
                    '37.712059855877314,-122.36434936523438',
                    '37.75350561243041,-122.37396240234374',
                  ],
                },
              ],
              poiList: [
                {
                  address: { freeformAddress: '2880 Broadway, New York, NY 10025' },
                  poi: { name: "S Restaurant Tom's" },
                  position: { lat: 40.80558, lon: -73.96548 },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/geometrySearch/:query.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        geometryList: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/:versionNumber/geometrySearch/:query.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          geometryList: z
            .array(
              z.object({
                position: z.string().exactOptional(),
                radius: z.int().exactOptional(),
                type: z.string().exactOptional(),
                vertices: z.array(z.string()).exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              geometryList: [
                {
                  type: 'POLYGON',
                  vertices: [
                    '37.7524152343544,-122.43576049804686',
                    '37.70660472542312,-122.43301391601562',
                    '37.712059855877314,-122.36434936523438',
                    '37.75350561243041,-122.37396240234374',
                  ],
                },
                { position: '37.71205,-121.36434', radius: 6000, type: 'CIRCLE' },
                { position: '37.31205,-121.36434', radius: 1000, type: 'CIRCLE' },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/nearbySearch/.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        lat: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        lon: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50000),
          )
          .default(10000)
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        minFuzzyLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(1)
          .exactOptional(),
        maxFuzzyLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(2)
          .exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/poiSearch/:query.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/reverseGeocode/crossStreet/:position.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        position: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(1)
          .exactOptional(),
        spatialKeys: z.stringbool().default(false).exactOptional(),
        heading: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10000)
          .exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/reverseGeocode/:position.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        position: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        spatialKeys: z.stringbool().default(false).exactOptional(),
        returnSpeedLimit: z.stringbool().default(false).exactOptional(),
        heading: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10000)
          .exactOptional(),
        number: z.string().exactOptional(),
        returnRoadUse: z.stringbool().default(false).exactOptional(),
        roadUse: z.string().exactOptional(),
        callback: z.string().default('cb').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/routedFilter/:position/:heading.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        position: z.string(),
        heading: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        poiList: z.string(),
        routingTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(4000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/:versionNumber/routedFilter/:position/:heading.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        position: z.string(),
        heading: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        routingTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(4000)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          poiList: z
            .array(
              z.object({
                address: z.object({ freeformAddress: z.string().exactOptional() }).exactOptional(),
                poi: z.object({ name: z.string().exactOptional() }).exactOptional(),
                position: z
                  .object({ lat: z.float32().exactOptional(), lon: z.float32().exactOptional() })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              poiList: [
                {
                  address: { freeformAddress: '9500 Gilman Dr, San Diego, CA 92037' },
                  poi: { name: 'University of California San Diego' },
                  position: { lat: 32.87349, lon: -117.2378 },
                },
                {
                  address: { freeformAddress: '7220 Trade St, San Diego, CA 92121' },
                  poi: { name: 'Cleaire Advanced Emission Controls' },
                  position: { lat: 37.83274, lon: -122.27631 },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/routedSearch/:query/:position/:heading.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        position: z.string(),
        heading: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        multiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .exactOptional(),
        routingTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(4000)
          .exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/s/:query.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/search/:query.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        minFuzzyLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(1)
          .exactOptional(),
        maxFuzzyLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(2)
          .exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/:versionNumber/searchAlongRoute/:query.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxDetourTime: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(3600),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          route: z
            .object({
              points: z
                .array(
                  z.object({ lat: z.float32().exactOptional(), lon: z.float32().exactOptional() }),
                )
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              route: {
                points: [
                  { lat: 37.7524152343544, lon: -122.43576049804686 },
                  { lat: 37.70660472542312, lon: -122.43301391601562 },
                  { lat: 37.712059855877314, lon: -122.36434936523438 },
                  { lat: 37.75350561243041, lon: -122.37396240234374 },
                ],
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:versionNumber/structuredGeocode.:ext',
    sValidator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        countryCode: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        streetNumber: z.string().exactOptional(),
        streetName: z.string().exactOptional(),
        crossStreet: z.string().exactOptional(),
        municipality: z.string().exactOptional(),
        municipalitySubdivision: z.string().exactOptional(),
        countryTertiarySubdivision: z.string().exactOptional(),
        countrySecondarySubdivision: z.string().exactOptional(),
        countrySubdivision: z.string().exactOptional(),
        postalCode: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
