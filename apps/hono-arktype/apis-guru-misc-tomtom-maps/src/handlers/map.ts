import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mapHandler = new Hono()
  .get(
    '/map/:versionNumber/copyrights.:format',
    sValidator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1'),
        format: "'json' | 'jsonp' | 'xml'",
      }),
    ),
    sValidator('query', type({ 'callback?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/copyrights/caption.:format',
    sValidator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1'),
        format: "'json' | 'jsonp' | 'xml'",
      }),
    ),
    sValidator('query', type({ 'callback?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/copyrights/:minLon/:minLat/:maxLon/:maxLat.:format',
    sValidator(
      'param',
      type({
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
      }),
    ),
    sValidator('query', type({ 'callback?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/copyrights/:zoom/:X/:Y.:format',
    sValidator(
      'param',
      type({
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
      }),
    ),
    sValidator('query', type({ 'callback?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/staticimage',
    sValidator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1'),
      }),
    ),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/tile/:layer/:style/:zoom/:X/:Y.pbf',
    sValidator(
      'param',
      type({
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
      }),
    ),
    sValidator('query', type({ 'view?': "'Unified' | 'IL' | 'IN'", 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/tile/:layer/:style/:zoom/:X/:Y.:format',
    sValidator(
      'param',
      type({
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
      }),
    ),
    sValidator(
      'query',
      type({
        'tileSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('256 | 512'),
        'view?': "'Unified' | 'IN'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/wms/',
    sValidator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1'),
      }),
    ),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/wms//',
    sValidator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1'),
      }),
    ),
    sValidator(
      'query',
      type({ service: "'WMS'", request: "'GetCapabilities'", 'version?': "'1.1.1'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/wmts/:key/:wmtsVersion/WMTSCapabilities.xml',
    sValidator(
      'param',
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1'),
        key: 'string',
        wmtsVersion: "'1.0.0'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
