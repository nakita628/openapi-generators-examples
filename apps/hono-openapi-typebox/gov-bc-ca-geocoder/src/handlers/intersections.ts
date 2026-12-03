import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const intersectionsHandler = new Hono()
  .get(
    '/intersections/near.:outputFormat',
    describeRoute({
      description: 'Represents intersections near a given point',
      responses: {
        '200': {
          description:
            'A list of selected intersections near a given point. Each intersection is in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
        },
      },
      summary: 'Find intersections near to a geographic point',
      tags: ['intersections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union(
              [
                Type.Literal('json'),
                Type.Literal('geojson'),
                Type.Literal('xhtml'),
                Type.Literal('kml'),
                Type.Literal('gml'),
                Type.Literal('csv'),
                Type.Literal('shpz'),
              ],
              { default: 'json' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          point: Type.String(),
          maxDistance: Type.Optional(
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
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minDegree: Type.Optional(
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
          maxDegree: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
  .get(
    '/intersections/nearest.:outputFormat',
    describeRoute({
      description: 'Represents the closest intersection to a given point',
      responses: {
        '200': {
          description:
            'The nearest intersection in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
        },
      },
      summary: 'Find nearest intersection to a geographic point',
      tags: ['intersections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union(
              [
                Type.Literal('json'),
                Type.Literal('geojson'),
                Type.Literal('xhtml'),
                Type.Literal('kml'),
                Type.Literal('gml'),
                Type.Literal('csv'),
                Type.Literal('shpz'),
              ],
              { default: 'json' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          point: Type.String(),
          maxDistance: Type.Optional(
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
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          minDegree: Type.Optional(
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
          maxDegree: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
  .get(
    '/intersections/within.:outputFormat',
    describeRoute({
      description: 'Represents all intersections within a given area',
      responses: {
        '200': {
          description:
            'A list of selected intersections within the given area. Each intersection is in Each intersection is in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
        },
      },
      summary: 'Find intersections in a geographic area',
      tags: ['intersections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union(
              [
                Type.Literal('json'),
                Type.Literal('geojson'),
                Type.Literal('xhtml'),
                Type.Literal('kml'),
                Type.Literal('gml'),
                Type.Literal('csv'),
                Type.Literal('shpz'),
              ],
              { default: 'json' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          bbox: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minDegree: Type.Optional(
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
          maxDegree: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
  .get(
    '/intersections/:intersectionID.:outputFormat',
    describeRoute({
      description: 'Represents a individual intersection',
      responses: {
        '200': {
          description:
            'The Intersection with the requested intersectionID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
        },
      },
      summary: 'Get an intersection by its unique ID',
      tags: ['intersections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          intersectionID: Type.String(),
          outputFormat: Type.Optional(
            Type.Union(
              [
                Type.Literal('json'),
                Type.Literal('geojson'),
                Type.Literal('xhtml'),
                Type.Literal('kml'),
                Type.Literal('gml'),
                Type.Literal('csv'),
                Type.Literal('shpz'),
              ],
              { default: 'json' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
