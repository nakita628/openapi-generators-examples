import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _200Response,
  _400Response,
  _403Response,
  _405Response,
  _404596Response,
  _5XxResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({ versionNumber: Type.Literal(2), ext: Type.Literal('json') }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          geometries: Type.String(),
          geometriesZoom: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(3),
              Type.Literal(4),
              Type.Literal(5),
              Type.Literal(6),
              Type.Literal(7),
              Type.Literal(8),
              Type.Literal(9),
              Type.Literal(10),
              Type.Literal(11),
              Type.Literal(12),
              Type.Literal(13),
              Type.Literal(14),
              Type.Literal(15),
              Type.Literal(16),
              Type.Literal(17),
              Type.Literal(18),
              Type.Literal(19),
              Type.Literal(20),
              Type.Literal(21),
              Type.Literal(22),
            ]),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          category: Type.String(),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          typeahead: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ofs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1900,
                () => 'must be <= 1900',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          countrySet: Type.Optional(Type.String()),
          lat: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          lon: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          topLeft: Type.Optional(Type.String()),
          btmRight: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          idxSet: Type.Optional(Type.String()),
          view: Type.Optional(
            Type.Union(
              [
                Type.Literal('Unified'),
                Type.Literal('IN'),
                Type.Literal('PK'),
                Type.Literal('IL'),
                Type.Literal('MA'),
              ],
              { default: 'Unified' },
            ),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          query: Type.String(),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          typeahead: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ofs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1900,
                () => 'must be <= 1900',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          countrySet: Type.Optional(Type.String()),
          lat: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          lon: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          topLeft: Type.Optional(Type.String()),
          btmRight: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          extendedPostalCodesFor: Type.Optional(Type.String()),
          view: Type.Optional(
            Type.Union(
              [
                Type.Literal('Unified'),
                Type.Literal('IN'),
                Type.Literal('PK'),
                Type.Literal('IL'),
                Type.Literal('MA'),
              ],
              { default: 'Unified' },
            ),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          query: Type.String(),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          storeResult: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          typeahead: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ofs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1900,
                () => 'must be <= 1900',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          countrySet: Type.Optional(Type.String()),
          lat: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          lon: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          topLeft: Type.Optional(Type.String()),
          btmRight: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          extendedPostalCodesFor: Type.Optional(Type.String()),
          view: Type.Optional(
            Type.Union(
              [
                Type.Literal('Unified'),
                Type.Literal('IN'),
                Type.Literal('PK'),
                Type.Literal('IL'),
                Type.Literal('MA'),
              ],
              { default: 'Unified' },
            ),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ geometryList: Type.String(), poiList: Type.String() })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            geometryList: Type.Optional(
              Type.Array(
                Type.Object({
                  position: Type.Optional(Type.String()),
                  radius: Type.Optional(Type.Integer()),
                  type: Type.Optional(Type.String()),
                  vertices: Type.Optional(Type.Array(Type.String())),
                }),
              ),
            ),
            poiList: Type.Optional(
              Type.Array(
                Type.Object({
                  address: Type.Optional(
                    Type.Object({ freeformAddress: Type.Optional(Type.String()) }),
                  ),
                  poi: Type.Optional(Type.Object({ name: Type.Optional(Type.String()) })),
                  position: Type.Optional(
                    Type.Object({
                      lat: Type.Optional(Type.Number()),
                      lon: Type.Optional(Type.Number()),
                    }),
                  ),
                }),
              ),
            ),
          },
          {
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
          },
        ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          query: Type.String(),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          geometryList: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          language: Type.Optional(Type.String()),
          extendedPostalCodesFor: Type.Optional(Type.String()),
          idxSet: Type.Optional(Type.String()),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          query: Type.String(),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          language: Type.Optional(Type.String()),
          extendedPostalCodesFor: Type.Optional(Type.String()),
          idxSet: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            geometryList: Type.Optional(
              Type.Array(
                Type.Object({
                  position: Type.Optional(Type.String()),
                  radius: Type.Optional(Type.Integer()),
                  type: Type.Optional(Type.String()),
                  vertices: Type.Optional(Type.Array(Type.String())),
                }),
              ),
            ),
          },
          {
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
          },
        ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lat: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          lon: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ofs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1900,
                () => 'must be <= 1900',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          countrySet: Type.Optional(Type.String()),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          topLeft: Type.Optional(Type.String()),
          btmRight: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          extendedPostalCodesFor: Type.Optional(Type.String()),
          minFuzzyLevel: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 4,
                () => 'must be <= 4',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxFuzzyLevel: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 4,
                () => 'must be <= 4',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          idxSet: Type.Optional(Type.String()),
          view: Type.Optional(
            Type.Union(
              [
                Type.Literal('Unified'),
                Type.Literal('IN'),
                Type.Literal('PK'),
                Type.Literal('IL'),
                Type.Literal('MA'),
              ],
              { default: 'Unified' },
            ),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          query: Type.String(),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          typeahead: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ofs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1900,
                () => 'must be <= 1900',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          countrySet: Type.Optional(Type.String()),
          lat: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          lon: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          topLeft: Type.Optional(Type.String()),
          btmRight: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          extendedPostalCodesFor: Type.Optional(Type.String()),
          view: Type.Optional(
            Type.Union(
              [
                Type.Literal('Unified'),
                Type.Literal('IN'),
                Type.Literal('PK'),
                Type.Literal('IL'),
                Type.Literal('MA'),
              ],
              { default: 'Unified' },
            ),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          position: Type.String(),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          spatialKeys: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          heading: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          language: Type.Optional(Type.String()),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          position: Type.String(),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          spatialKeys: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          returnSpeedLimit: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          heading: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          number: Type.Optional(Type.String()),
          returnRoadUse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          roadUse: Type.Optional(Type.String()),
          callback: Type.Optional(Type.String({ default: 'cb' })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          position: Type.String(),
          heading: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          poiList: Type.String(),
          routingTimeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          position: Type.String(),
          heading: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          routingTimeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            poiList: Type.Optional(
              Type.Array(
                Type.Object({
                  address: Type.Optional(
                    Type.Object({ freeformAddress: Type.Optional(Type.String()) }),
                  ),
                  poi: Type.Optional(Type.Object({ name: Type.Optional(Type.String()) })),
                  position: Type.Optional(
                    Type.Object({
                      lat: Type.Optional(Type.Number()),
                      lon: Type.Optional(Type.Number()),
                    }),
                  ),
                }),
              ),
            ),
          },
          {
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
          },
        ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          query: Type.String(),
          position: Type.String(),
          heading: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          typeahead: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          multiplier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          routingTimeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          language: Type.Optional(Type.String()),
          extendedPostalCodesFor: Type.Optional(Type.String()),
          idxSet: Type.Optional(Type.String()),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          query: Type.String(),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          typeahead: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ofs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1900,
                () => 'must be <= 1900',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          countrySet: Type.Optional(Type.String()),
          lat: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          lon: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          topLeft: Type.Optional(Type.String()),
          btmRight: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          idxSet: Type.Optional(Type.String()),
          view: Type.Optional(
            Type.Union(
              [
                Type.Literal('Unified'),
                Type.Literal('IN'),
                Type.Literal('PK'),
                Type.Literal('IL'),
                Type.Literal('MA'),
              ],
              { default: 'Unified' },
            ),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          query: Type.String(),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          typeahead: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ofs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1900,
                () => 'must be <= 1900',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          countrySet: Type.Optional(Type.String()),
          lat: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          lon: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          radius: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          topLeft: Type.Optional(Type.String()),
          btmRight: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          extendedPostalCodesFor: Type.Optional(Type.String()),
          minFuzzyLevel: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 4,
                () => 'must be <= 4',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxFuzzyLevel: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 4,
                () => 'must be <= 4',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          idxSet: Type.Optional(Type.String()),
          view: Type.Optional(
            Type.Union(
              [
                Type.Literal('Unified'),
                Type.Literal('IN'),
                Type.Literal('PK'),
                Type.Literal('IL'),
                Type.Literal('MA'),
              ],
              { default: 'Unified' },
            ),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          query: Type.String(),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxDetourTime: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 3600,
              () => 'must be <= 3600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            route: Type.Optional(
              Type.Object({
                points: Type.Optional(
                  Type.Array(
                    Type.Object({
                      lat: Type.Optional(Type.Number()),
                      lon: Type.Optional(Type.Number()),
                    }),
                  ),
                ),
              }),
            ),
          },
          {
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
          },
        ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(2),
          ext: Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('js'),
            Type.Literal('xml'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          countryCode: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ofs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1900,
                () => 'must be <= 1900',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          streetNumber: Type.Optional(Type.String()),
          streetName: Type.Optional(Type.String()),
          crossStreet: Type.Optional(Type.String()),
          municipality: Type.Optional(Type.String()),
          municipalitySubdivision: Type.Optional(Type.String()),
          countryTertiarySubdivision: Type.Optional(Type.String()),
          countrySecondarySubdivision: Type.Optional(Type.String()),
          countrySubdivision: Type.Optional(Type.String()),
          postalCode: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          extendedPostalCodesFor: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
