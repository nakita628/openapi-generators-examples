import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const mapRouter = t.router({
  getMapVersionNumberCopyrightsFormat: t.procedure
    .input(type({ versionNumber: '1', format: "'json' | 'jsonp' | 'xml'", 'callback?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsCaptionFormat: t.procedure
    .input(type({ versionNumber: '1', format: "'json' | 'jsonp' | 'xml'", 'callback?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormat: t.procedure
    .input(
      type({
        versionNumber: '1',
        format: "'json' | 'jsonp' | 'xml'",
        minLon: 'number',
        minLat: 'number',
        maxLon: 'number',
        maxLat: 'number',
        'callback?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsZoomXYFormat: t.procedure
    .input(
      type({
        versionNumber: '1',
        format: "'json' | 'jsonp' | 'xml'",
        zoom: type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18),
        X: 'number.integer',
        Y: 'number.integer',
        'callback?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberStaticimage: t.procedure
    .input(
      type({
        versionNumber: '1',
        'layer?': "'basic' | 'hybrid' | 'labels'",
        'style?': "'main' | 'night'",
        'format?': "'png' | 'jpg' | 'jpeg'",
        'zoom?': type.enumerated(
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
        ),
        'center?': type('string').and(/^-*\d+\.*\d*, *-*\d+\.*\d*$/),
        'width?': 'number.integer >= 1 & number.integer <= 8192',
        'height?': 'number.integer >= 1 & number.integer <= 8192',
        'bbox?': type('string').and(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/),
        'view?': "'Unified' | 'IN'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberTileLayerStyleZoomXYPbf: t.procedure
    .input(
      type({
        versionNumber: '1',
        layer: "'basic' | 'hybrid' | 'labels'",
        style: "'main'",
        zoom: type.enumerated(
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
        ),
        X: 'number.integer',
        Y: 'number.integer',
        'view?': "'Unified' | 'IL' | 'IN'",
        'language?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberTileLayerStyleZoomXYFormat: t.procedure
    .input(
      type({
        versionNumber: '1',
        layer: "'basic' | 'hybrid' | 'labels'",
        style: "'main' | 'night'",
        zoom: type.enumerated(
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
        ),
        X: 'number.integer',
        Y: 'number.integer',
        format: "'jpg' | 'png'",
        'tileSize?': '256 | 512',
        'view?': "'Unified' | 'IN'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWms: t.procedure
    .input(
      type({
        versionNumber: '1',
        request: "'GetMap'",
        srs: "'EPSG:3857' | 'EPSG:4326'",
        bbox: type('string').and(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/),
        width: 'number.integer',
        height: 'number.integer',
        format: "'image/jpeg' | 'image/png'",
        layers: "'basic'",
        'styles?': "''",
        'service?': "'WMS'",
        version: "'1.1.1'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWms: t.procedure
    .input(
      type({
        versionNumber: '1',
        service: "'WMS'",
        request: "'GetCapabilities'",
        'version?': "'1.1.1'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml: t.procedure
    .input(type({ versionNumber: '1', key: 'string', wmtsVersion: "'1.0.0'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
