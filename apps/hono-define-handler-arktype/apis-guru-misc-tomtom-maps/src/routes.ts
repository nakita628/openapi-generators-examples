import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getMapVersionNumberCopyrightsFormatHandler = defineHandler({
  param: {
    '~standard': type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      format: "'json' | 'jsonp' | 'xml'",
    })['~standard'],
  },
  query: { '~standard': type({ 'callback?': 'string' })['~standard'] },
})

export const getMapVersionNumberCopyrightsCaptionFormatHandler = defineHandler({
  param: {
    '~standard': type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      format: "'json' | 'jsonp' | 'xml'",
    })['~standard'],
  },
  query: { '~standard': type({ 'callback?': 'string' })['~standard'] },
})

export const getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormatHandler = defineHandler({
  param: {
    '~standard': type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      format: "'json' | 'jsonp' | 'xml'",
      minLon: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      minLat: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      maxLon: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      maxLat: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'callback?': 'string' })['~standard'] },
})

export const getMapVersionNumberCopyrightsZoomXYFormatHandler = defineHandler({
  param: {
    '~standard': type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      format: "'json' | 'jsonp' | 'xml'",
      zoom: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18)),
      X: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Y: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'callback?': 'string' })['~standard'] },
})

export const getMapVersionNumberStaticimageHandler = defineHandler({
  param: {
    '~standard': type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'layer?': "'basic' | 'hybrid' | 'labels'",
      'style?': "'main' | 'night'",
      'format?': "'png' | 'jpg' | 'jpeg'",
      'zoom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(
          type.enumerated(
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
        ),
      'center?': type('string').and(/^-*\d+\.*\d*, *-*\d+\.*\d*$/),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 8192'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 8192'),
      'bbox?': type('string').and(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/),
      'view?': "'Unified' | 'IN'",
    })['~standard'],
  },
})

export const getMapVersionNumberTileLayerStyleZoomXYPbfHandler = defineHandler({
  param: {
    '~standard': type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      layer: "'basic' | 'hybrid' | 'labels'",
      style: "'main'",
      zoom: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(
          type.enumerated(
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
        ),
      X: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Y: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'view?': "'Unified' | 'IL' | 'IN'", 'language?': 'string' })['~standard'],
  },
})

export const getMapVersionNumberTileLayerStyleZoomXYFormatHandler = defineHandler({
  param: {
    '~standard': type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      layer: "'basic' | 'hybrid' | 'labels'",
      style: "'main' | 'night'",
      zoom: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(
          type.enumerated(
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
        ),
      X: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Y: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      format: "'jpg' | 'png'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'tileSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('256 | 512'),
      'view?': "'Unified' | 'IN'",
    })['~standard'],
  },
})

export const getMapVersionNumberWmsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      request: "'GetMap'",
      srs: "'EPSG:3857' | 'EPSG:4326'",
      bbox: type('string').and(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/),
      width: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      height: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      format: "'image/jpeg' | 'image/png'",
      layers: "'basic'",
      'styles?': "''",
      'service?': "'WMS'",
      version: "'1.1.1'",
    })['~standard'],
  },
})

export const getMapVersionNumberWmsIndexHandler2 = defineHandler({
  param: {
    '~standard': type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
    })['~standard'],
  },
  query: {
    '~standard': type({ service: "'WMS'", request: "'GetCapabilities'", 'version?': "'1.1.1'" })[
      '~standard'
    ],
  },
})

export const getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlHandler = defineHandler({
  param: {
    '~standard': type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      key: 'string',
      wmtsVersion: "'1.0.0'",
    })['~standard'],
  },
})
