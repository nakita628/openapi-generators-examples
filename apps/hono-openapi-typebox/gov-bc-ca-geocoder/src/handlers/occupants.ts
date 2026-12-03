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

export const occupantsHandler = new Hono()
  .get(
    '/occupants/addresses.:outputFormat',
    describeRoute({
      description:
        'Represents the set of occupants whose addresses best match a given query address. Every occupant has an associated site which has a standardized address and a coordinate location on the Earth.',
      responses: {
        '200': {
          description:
            'A list of matching occupants, sites, and their physical locations. Response document will contain one <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#about-query-representation" target="_blank">About Query Representation</a> and one <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a> for each matching occupant.',
        },
      },
      summary: 'Geocode an address and identify site occupants',
      tags: ['occupants'],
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
          addressString: Type.Optional(Type.String()),
          tags: Type.Optional(Type.String()),
          locationDescriptor: Type.Optional(
            Type.Union(
              [
                Type.Literal('any'),
                Type.Literal('accessPoint'),
                Type.Literal('frontDoorPoint'),
                Type.Literal('parcelPoint'),
                Type.Literal('rooftopPoint'),
                Type.Literal('routingPoint'),
              ],
              { default: 'any' },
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
          interpolation: Type.Optional(
            Type.Union([Type.Literal('adaptive'), Type.Literal('linear'), Type.Literal('none')], {
              default: 'adaptive',
            }),
          ),
          echo: Type.Optional(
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
          brief: Type.Optional(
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
          autoComplete: Type.Optional(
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
          setBack: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
          minScore: Type.Optional(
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
          matchPrecision: Type.Optional(Type.String({ default: 'OCCUPANT' })),
          matchPrecisionNot: Type.Optional(Type.String()),
          siteName: Type.Optional(Type.String()),
          unitDesignator: Type.Optional(
            Type.Union([
              Type.Literal('APT'),
              Type.Literal('BLDG'),
              Type.Literal('BSMT'),
              Type.Literal('FLR'),
              Type.Literal('LOBBY'),
              Type.Literal('LWR'),
              Type.Literal('PAD'),
              Type.Literal('PH'),
              Type.Literal('REAR'),
              Type.Literal('RM'),
              Type.Literal('SIDE'),
              Type.Literal('SITE'),
              Type.Literal('SUITE'),
              Type.Literal('TH'),
              Type.Literal('UNIT'),
              Type.Literal('UPPR'),
            ]),
          ),
          unitNumber: Type.Optional(Type.String()),
          unitNumberSuffix: Type.Optional(Type.String()),
          civicNumber: Type.Optional(Type.String()),
          civicNumberSuffix: Type.Optional(Type.String()),
          streetName: Type.Optional(Type.String()),
          streetType: Type.Optional(Type.String()),
          streetDirection: Type.Optional(
            Type.Union([
              Type.Literal('N'),
              Type.Literal('S'),
              Type.Literal('E'),
              Type.Literal('W'),
              Type.Literal('O'),
              Type.Literal('NE'),
              Type.Literal('NO'),
              Type.Literal('NW'),
              Type.Literal('SE'),
              Type.Literal('SO'),
              Type.Literal('SW'),
            ]),
          ),
          streetQualifier: Type.Optional(Type.String()),
          localityName: Type.Optional(Type.String()),
          provinceCode: Type.Optional(Type.String({ default: 'BC' })),
          localities: Type.Optional(Type.String()),
          notLocalities: Type.Optional(Type.String()),
          bbox: Type.Optional(Type.String()),
          centre: Type.Optional(Type.String()),
          maxDistance: Type.Optional(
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
          extrapolate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          parcelPoint: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/near.:outputFormat',
    describeRoute({
      description: 'Represents occupants near a given point in order of closest to farthest',
      responses: {
        '200': {
          description:
            'A list of selected occupants that are near a given point in order of closest to farther. Each occupant is returned as a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Find occupants of sites near to a geographic point',
      tags: ['occupants'],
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
          tags: Type.Optional(Type.String()),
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
          locationDescriptor: Type.Optional(
            Type.Union(
              [
                Type.Literal('any'),
                Type.Literal('accessPoint'),
                Type.Literal('frontDoorPoint'),
                Type.Literal('parcelPoint'),
                Type.Literal('rooftopPoint'),
                Type.Literal('routingPoint'),
              ],
              { default: 'any' },
            ),
          ),
          brief: Type.Optional(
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
          setBack: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
    '/occupants/nearest.:outputFormat',
    describeRoute({
      description: 'Represents the closest occupant to a given point',
      responses: {
        '200': {
          description:
            'The nearest occupant in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Find occupants of the site nearest to a geographic point',
      tags: ['occupants'],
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
          tags: Type.Optional(Type.String()),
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
          locationDescriptor: Type.Optional(
            Type.Union(
              [
                Type.Literal('any'),
                Type.Literal('accessPoint'),
                Type.Literal('frontDoorPoint'),
                Type.Literal('parcelPoint'),
                Type.Literal('rooftopPoint'),
                Type.Literal('routingPoint'),
              ],
              { default: 'any' },
            ),
          ),
          brief: Type.Optional(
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
          setBack: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
    '/occupants/within.:outputFormat',
    describeRoute({
      description: 'Represents all occupants within a given area',
      responses: {
        '200': {
          description:
            'A list of selected occupants within the given area. Each occupant is returned in a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Find occupants of sites in a geographic area',
      tags: ['occupants'],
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
          tags: Type.Optional(Type.String()),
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
          locationDescriptor: Type.Optional(
            Type.Union(
              [
                Type.Literal('any'),
                Type.Literal('accessPoint'),
                Type.Literal('frontDoorPoint'),
                Type.Literal('parcelPoint'),
                Type.Literal('rooftopPoint'),
                Type.Literal('routingPoint'),
              ],
              { default: 'any' },
            ),
          ),
          brief: Type.Optional(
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
          setBack: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
    '/occupants/:occupantID.:outputFormat',
    describeRoute({
      description: 'Represents an individual occupant',
      responses: {
        '200': {
          description:
            'The occupant with the requested occupantID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Get an occupant (of a site) by its unique ID',
      tags: ['occupants'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          occupantID: Type.String(),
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
          locationDescriptor: Type.Optional(
            Type.Union(
              [
                Type.Literal('any'),
                Type.Literal('accessPoint'),
                Type.Literal('frontDoorPoint'),
                Type.Literal('parcelPoint'),
                Type.Literal('rooftopPoint'),
                Type.Literal('routingPoint'),
              ],
              { default: 'any' },
            ),
          ),
          brief: Type.Optional(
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
          setBack: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
