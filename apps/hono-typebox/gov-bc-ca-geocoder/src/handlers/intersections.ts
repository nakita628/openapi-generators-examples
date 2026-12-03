import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const intersectionsHandler = new Hono()
  .get(
    '/intersections/near.:outputFormat',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intersections/nearest.:outputFormat',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intersections/within.:outputFormat',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intersections/:intersectionID.:outputFormat',
    tbValidator(
      'param',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
