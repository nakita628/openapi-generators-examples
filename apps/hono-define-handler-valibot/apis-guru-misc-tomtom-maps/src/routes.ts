import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getMapVersionNumberCopyrightsFormatHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [1] }),
      v.transform((input) => Number(input)),
      v.literal(1),
    ),
    format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
  }),
  query: v.partial(v.object({ callback: v.string() })),
})

export const getMapVersionNumberCopyrightsCaptionFormatHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [1] }),
      v.transform((input) => Number(input)),
      v.literal(1),
    ),
    format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
  }),
  query: v.partial(v.object({ callback: v.string() })),
})

export const getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormatHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [1] }),
      v.transform((input) => Number(input)),
      v.literal(1),
    ),
    format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
    minLon: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    minLat: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    maxLon: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    maxLat: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  query: v.partial(v.object({ callback: v.string() })),
})

export const getMapVersionNumberCopyrightsZoomXYFormatHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [1] }),
      v.transform((input) => Number(input)),
      v.literal(1),
    ),
    format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
    zoom: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({
        type: 'integer',
        enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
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
      ]),
    ),
    X: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    Y: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ callback: v.string() })),
})

export const getMapVersionNumberStaticimageHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [1] }),
      v.transform((input) => Number(input)),
      v.literal(1),
    ),
  }),
  query: v.object({
    layer: v.optional(v.picklist(['basic', 'hybrid', 'labels']), 'basic'),
    style: v.optional(v.picklist(['main', 'night']), 'main'),
    format: v.optional(v.picklist(['png', 'jpg', 'jpeg']), 'png'),
    zoom: v.pipe(
      v.optional(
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
        '12',
      ),
      v.metadata({ default: 12 }),
    ),
    center: v.optional(v.pipe(v.string(), v.regex(/^-*\d+\.*\d*, *-*\d+\.*\d*$/))),
    width: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 8192 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(8192),
        ),
        '512',
      ),
      v.metadata({ default: 512 }),
    ),
    height: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 8192 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(8192),
        ),
        '512',
      ),
      v.metadata({ default: 512 }),
    ),
    bbox: v.optional(v.pipe(v.string(), v.regex(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/))),
    view: v.optional(v.picklist(['Unified', 'IN'])),
  }),
})

export const getMapVersionNumberTileLayerStyleZoomXYPbfHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [1] }),
      v.transform((input) => Number(input)),
      v.literal(1),
    ),
    layer: v.picklist(['basic', 'hybrid', 'labels']),
    style: v.literal('main'),
    zoom: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({
        type: 'integer',
        enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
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
    X: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    Y: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    view: v.optional(v.picklist(['Unified', 'IL', 'IN'])),
    language: v.optional(v.string(), 'NGT'),
  }),
})

export const getMapVersionNumberTileLayerStyleZoomXYFormatHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [1] }),
      v.transform((input) => Number(input)),
      v.literal(1),
    ),
    layer: v.picklist(['basic', 'hybrid', 'labels']),
    style: v.picklist(['main', 'night']),
    zoom: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({
        type: 'integer',
        enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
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
    X: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    Y: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    format: v.picklist(['jpg', 'png']),
  }),
  query: v.object({
    tileSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [256, 512] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(256), v.literal(512)]),
        ),
        '256',
      ),
      v.metadata({ default: 256 }),
    ),
    view: v.optional(v.picklist(['Unified', 'IN'])),
  }),
})

export const getMapVersionNumberWmsIndexHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [1] }),
      v.transform((input) => Number(input)),
      v.literal(1),
    ),
  }),
  query: v.object({
    request: v.literal('GetMap'),
    srs: v.picklist(['EPSG:3857', 'EPSG:4326']),
    bbox: v.pipe(v.string(), v.regex(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/)),
    width: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    height: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    format: v.picklist(['image/jpeg', 'image/png']),
    layers: v.literal('basic'),
    styles: v.optional(v.literal('')),
    service: v.optional(v.literal('WMS')),
    version: v.literal('1.1.1'),
  }),
})

export const getMapVersionNumberWmsIndexHandler2 = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [1] }),
      v.transform((input) => Number(input)),
      v.literal(1),
    ),
  }),
  query: v.object({
    service: v.literal('WMS'),
    request: v.literal('GetCapabilities'),
    version: v.optional(v.literal('1.1.1')),
  }),
})

export const getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [1] }),
      v.transform((input) => Number(input)),
      v.literal(1),
    ),
    key: v.string(),
    wmtsVersion: v.literal('1.0.0'),
  }),
})
