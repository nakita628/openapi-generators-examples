import { t, type UnwrapSchema } from 'elysia'

export const MapModel = {
  getMapByVersionNumberCopyrightsByFormatParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('1'), t.Literal(1)]))
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    format: t.UnionEnum(['json', 'jsonp', 'xml'], { default: 'xml' }),
  }),
  getMapByVersionNumberCopyrightsByFormatQuery: t.Object({ callback: t.Optional(t.String()) }),
  getMapByVersionNumberCopyrightsCaptionByFormatParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('1'), t.Literal(1)]))
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    format: t.UnionEnum(['json', 'jsonp', 'xml'], { default: 'xml' }),
  }),
  getMapByVersionNumberCopyrightsCaptionByFormatQuery: t.Object({
    callback: t.Optional(t.String()),
  }),
  getMapByVersionNumberStaticimageParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('1'), t.Literal(1)]))
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  getMapByVersionNumberStaticimageQuery: t.Object({
    layer: t.Optional(t.UnionEnum(['basic', 'hybrid', 'labels'], { default: 'basic' })),
    style: t.Optional(t.UnionEnum(['main', 'night'], { default: 'main' })),
    format: t.Optional(t.UnionEnum(['png', 'jpg', 'jpeg'], { default: 'png' })),
    zoom: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
              t.Literal('13'),
              t.Literal('14'),
              t.Literal('15'),
              t.Literal('16'),
              t.Literal('17'),
              t.Literal('18'),
              t.Literal('19'),
              t.Literal('20'),
              t.Literal('21'),
              t.Literal('22'),
            ]),
            t.UnionEnum(
              [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
              { default: 12 },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 0
            | 1
            | 2
            | 3
            | 4
            | 5
            | 6
            | 7
            | 8
            | 9
            | 10
            | 11
            | 12
            | 13
            | 14
            | 15
            | 16
            | 17
            | 18
            | 19
            | 20
            | 21
            | 22 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    center: t.Optional(t.String({ pattern: '^-*\\d+\\.*\\d*, *-*\\d+\\.*\\d*$' })),
    width: t.Optional(t.Integer({ minimum: 1, maximum: 8192, default: 512 })),
    height: t.Optional(t.Integer({ minimum: 1, maximum: 8192, default: 512 })),
    bbox: t.Optional(t.String({ pattern: '^(-*\\d+\\.*\\d*,){3}(-*\\d+\\.*\\d*)$' })),
    view: t.Optional(t.UnionEnum(['Unified', 'IN'], { default: undefined })),
  }),
  GetMapParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('1'), t.Literal(1)]))
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  GetMapQuery: t.Object({
    request: t.Literal('GetMap'),
    srs: t.UnionEnum(['EPSG:3857', 'EPSG:4326'], { default: undefined }),
    bbox: t.String({ pattern: '^(-*\\d+\\.*\\d*, *){3}(-*\\d+\\.*\\d*)$' }),
    width: t.Integer({ maximum: 9007199254740991 }),
    height: t.Integer({ maximum: 9007199254740991 }),
    format: t.UnionEnum(['image/jpeg', 'image/png'], { default: undefined }),
    layers: t.Literal('basic'),
    styles: t.Optional(t.Literal('')),
    service: t.Optional(t.Literal('WMS')),
    version: t.Literal('1.1.1'),
  }),
  GetCapabilitiesParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('1'), t.Literal(1)]))
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  GetCapabilitiesQuery: t.Object({
    service: t.Literal('WMS'),
    request: t.Literal('GetCapabilities'),
    version: t.Optional(t.Literal('1.1.1')),
  }),
  getMapByVersionNumberWmtsByKeyByWmtsVersionWMTSCapabilitiesXmlParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('1'), t.Literal(1)]))
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    key: t.String(),
    wmtsVersion: t.Literal('1.0.0'),
  }),
} as const

export type MapModel = { [k in keyof typeof MapModel]: UnwrapSchema<(typeof MapModel)[k]> }
