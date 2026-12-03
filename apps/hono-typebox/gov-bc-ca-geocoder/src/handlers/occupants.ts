import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const occupantsHandler = new Hono()
  .get(
    '/occupants/addresses.:outputFormat',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/near.:outputFormat',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/nearest.:outputFormat',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/within.:outputFormat',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/:occupantID.:outputFormat',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
