import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const mapHandler = new Hono()
  .get(
    '/map/:versionNumber/copyrights.:format',
    tbValidator(
      'param',
      Type.Object({
        versionNumber: Type.Literal(1),
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('jsonp'), Type.Literal('xml')], {
            default: 'xml',
          }),
        ),
      }),
    ),
    tbValidator('query', Type.Object({ callback: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/copyrights/caption.:format',
    tbValidator(
      'param',
      Type.Object({
        versionNumber: Type.Literal(1),
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('jsonp'), Type.Literal('xml')], {
            default: 'xml',
          }),
        ),
      }),
    ),
    tbValidator('query', Type.Object({ callback: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/copyrights/:minLon/:minLat/:maxLon/:maxLat.:format',
    tbValidator(
      'param',
      Type.Object({
        versionNumber: Type.Literal(1),
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('jsonp'), Type.Literal('xml')], {
            default: 'xml',
          }),
        ),
        minLon: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        minLat: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        maxLon: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        maxLat: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ callback: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/copyrights/:zoom/:X/:Y.:format',
    tbValidator(
      'param',
      Type.Object({
        versionNumber: Type.Literal(1),
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('jsonp'), Type.Literal('xml')], {
            default: 'xml',
          }),
        ),
        zoom: Type.Union([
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
        ]),
        X: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        Y: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ callback: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/staticimage',
    tbValidator('param', Type.Object({ versionNumber: Type.Literal(1) })),
    tbValidator(
      'query',
      Type.Object({
        layer: Type.Optional(
          Type.Union([Type.Literal('basic'), Type.Literal('hybrid'), Type.Literal('labels')], {
            default: 'basic',
          }),
        ),
        style: Type.Optional(
          Type.Union([Type.Literal('main'), Type.Literal('night')], { default: 'main' }),
        ),
        format: Type.Optional(
          Type.Union([Type.Literal('png'), Type.Literal('jpg'), Type.Literal('jpeg')], {
            default: 'png',
          }),
        ),
        zoom: Type.Optional(
          Type.Union(
            [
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
            ],
            { default: 12 },
          ),
        ),
        center: Type.Optional(Type.String({ pattern: '^-*\\d+\\.*\\d*, *-*\\d+\\.*\\d*$' })),
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '512' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 8192,
              () => 'must be <= 8192',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        height: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '512' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 8192,
              () => 'must be <= 8192',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        bbox: Type.Optional(Type.String({ pattern: '^(-*\\d+\\.*\\d*,){3}(-*\\d+\\.*\\d*)$' })),
        view: Type.Optional(Type.Union([Type.Literal('Unified'), Type.Literal('IN')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/tile/:layer/:style/:zoom/:X/:Y.pbf',
    tbValidator(
      'param',
      Type.Object({
        versionNumber: Type.Literal(1),
        layer: Type.Union([Type.Literal('basic'), Type.Literal('hybrid'), Type.Literal('labels')]),
        style: Type.Literal('main'),
        zoom: Type.Union([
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
        X: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        Y: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        view: Type.Optional(
          Type.Union([Type.Literal('Unified'), Type.Literal('IL'), Type.Literal('IN')]),
        ),
        language: Type.Optional(Type.String({ default: 'NGT' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/tile/:layer/:style/:zoom/:X/:Y.:format',
    tbValidator(
      'param',
      Type.Object({
        versionNumber: Type.Literal(1),
        layer: Type.Union([Type.Literal('basic'), Type.Literal('hybrid'), Type.Literal('labels')]),
        style: Type.Union([Type.Literal('main'), Type.Literal('night')]),
        zoom: Type.Union([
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
        X: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        Y: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        format: Type.Union([Type.Literal('jpg'), Type.Literal('png')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        tileSize: Type.Optional(
          Type.Union([Type.Literal(256), Type.Literal(512)], { default: 256 }),
        ),
        view: Type.Optional(Type.Union([Type.Literal('Unified'), Type.Literal('IN')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/wms/',
    tbValidator('param', Type.Object({ versionNumber: Type.Literal(1) })),
    tbValidator(
      'query',
      Type.Object({
        request: Type.Literal('GetMap'),
        srs: Type.Union([Type.Literal('EPSG:3857'), Type.Literal('EPSG:4326')]),
        bbox: Type.String({ pattern: '^(-*\\d+\\.*\\d*, *){3}(-*\\d+\\.*\\d*)$' }),
        width: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        height: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        format: Type.Union([Type.Literal('image/jpeg'), Type.Literal('image/png')]),
        layers: Type.Literal('basic'),
        styles: Type.Optional(Type.Literal('')),
        service: Type.Optional(Type.Literal('WMS')),
        version: Type.Literal('1.1.1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/wms//',
    tbValidator('param', Type.Object({ versionNumber: Type.Literal(1) })),
    tbValidator(
      'query',
      Type.Object({
        service: Type.Literal('WMS'),
        request: Type.Literal('GetCapabilities'),
        version: Type.Optional(Type.Literal('1.1.1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/wmts/:key/:wmtsVersion/WMTSCapabilities.xml',
    tbValidator(
      'param',
      Type.Object({
        versionNumber: Type.Literal(1),
        key: Type.String(),
        wmtsVersion: Type.Literal('1.0.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
