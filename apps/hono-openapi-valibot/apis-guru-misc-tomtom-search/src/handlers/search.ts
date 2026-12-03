import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        ext: v.literal('json'),
      }),
    ),
    validator(
      'query',
      v.object({
        geometries: v.string(),
        geometriesZoom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
              ],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
              v.literal(8),
              v.literal(9),
              v.literal(10),
              v.literal(11),
              v.literal(12),
              v.literal(13),
              v.literal(14),
              v.literal(15),
              v.literal(16),
              v.literal(17),
              v.literal(18),
              v.literal(19),
              v.literal(20),
              v.literal(21),
              v.literal(22),
            ]),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        category: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        typeahead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ofs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1900 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1900),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        idxSet: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        typeahead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ofs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1900 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1900),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        storeResult: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        typeahead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ofs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1900 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1900),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator('query', v.object({ geometryList: v.string(), poiList: v.string() })),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            geometryList: v.array(
              v.partial(
                v.object({
                  position: v.string(),
                  radius: v.pipe(v.number(), v.integer()),
                  type: v.string(),
                  vertices: v.array(v.string()),
                }),
              ),
            ),
            poiList: v.array(
              v.partial(
                v.object({
                  address: v.partial(v.object({ freeformAddress: v.string() })),
                  poi: v.partial(v.object({ name: v.string() })),
                  position: v.partial(
                    v.object({
                      lat: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      lon: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
        v.metadata({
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        geometryList: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        idxSet: v.optional(v.string()),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        idxSet: v.optional(v.string()),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            geometryList: v.array(
              v.partial(
                v.object({
                  position: v.string(),
                  radius: v.pipe(v.number(), v.integer()),
                  type: v.string(),
                  vertices: v.array(v.string()),
                }),
              ),
            ),
          }),
        ),
        v.metadata({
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        lat: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        lon: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ofs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1900 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1900),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        countrySet: v.optional(v.string()),
        radius: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(50000),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        minFuzzyLevel: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(4),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        maxFuzzyLevel: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(4),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
        idxSet: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        typeahead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ofs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1900 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1900),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        position: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        spatialKeys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        heading: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
        language: v.optional(v.string()),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        position: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        spatialKeys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        returnSpeedLimit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        heading: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
        number: v.optional(v.string()),
        returnRoadUse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        roadUse: v.optional(v.string()),
        callback: v.optional(v.string(), 'cb'),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        position: v.string(),
        heading: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        poiList: v.string(),
        routingTimeout: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '4000',
          ),
          v.metadata({ default: 4000 }),
        ),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        position: v.string(),
        heading: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        routingTimeout: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '4000',
          ),
          v.metadata({ default: 4000 }),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            poiList: v.array(
              v.partial(
                v.object({
                  address: v.partial(v.object({ freeformAddress: v.string() })),
                  poi: v.partial(v.object({ name: v.string() })),
                  position: v.partial(
                    v.object({
                      lat: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      lon: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
        v.metadata({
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        position: v.string(),
        heading: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        typeahead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        multiplier: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
        routingTimeout: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '4000',
          ),
          v.metadata({ default: 4000 }),
        ),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        idxSet: v.optional(v.string()),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        typeahead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ofs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1900 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1900),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        idxSet: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        typeahead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ofs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1900 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1900),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        minFuzzyLevel: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(4),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        maxFuzzyLevel: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(4),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
        idxSet: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        maxDetourTime: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 3600 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(3600),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            route: v.partial(
              v.object({
                points: v.array(
                  v.partial(
                    v.object({
                      lat: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      lon: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          }),
        ),
        v.metadata({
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
      }),
    ),
    validator(
      'query',
      v.object({
        countryCode: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ofs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1900 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1900),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        streetNumber: v.optional(v.string()),
        streetName: v.optional(v.string()),
        crossStreet: v.optional(v.string()),
        municipality: v.optional(v.string()),
        municipalitySubdivision: v.optional(v.string()),
        countryTertiarySubdivision: v.optional(v.string()),
        countrySecondarySubdivision: v.optional(v.string()),
        countrySubdivision: v.optional(v.string()),
        postalCode: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
