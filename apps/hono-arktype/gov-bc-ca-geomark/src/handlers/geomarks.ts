import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const geomarksHandler = new Hono()
  .post(
    '/geomarks/copy',
    sValidator(
      'query',
      type({
        geomarkUrl: 'string',
        'resultFormat?':
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
        'allowOverlap?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('false | true'),
        'callback?': 'string',
        'redirectUrl?': 'string',
        'failureRedirectUrl?': 'string',
        'bufferMetres?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bufferJoin?': "'ROUND' | 'MITRE' | 'BEVEL'",
        'bufferCap?': "'ROUND' | 'SQUARE' | 'FLAT'",
        'bufferMitreLimit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bufferSegments?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geomarks/new',
    sValidator(
      'form',
      type({
        'allowOverlap?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('false | true')
          .describe('When multiple=true select this option to allow overlapping geometries'),
        'body?': type('string').describe(
          'The binary or character content representing the geometry or geometries',
        ),
        'bufferCap?': type("'ROUND' | 'SQUARE' | 'FLAT'").describe(
          'If bufferMetres is specified, The style of buffer to use at the ends of a buffered line.',
        ),
        'bufferJoin?': type("'ROUND' | 'MITRE' | 'BEVEL'").describe(
          'If bufferMetres is specified, The style of buffer to use for joins between the line segments for lines and polygons.',
        ),
        'bufferMetres?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The amount to buffer the geometry in metres, must only contain numerical digits (e.g 10). Leave blank and no buffer will be added to input geometries. If blank then any Point, LineString, MultiPoint and MultiLineString geometries will be ignored.',
          ),
        'bufferMitreLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'If bufferMetres is specified, the maximum ratio of distance from the original geometry to a mitre buffer point and the buffer amount. If the ratio is greater than this a bevel will be used instead. This prevents infinite distances when the angle between the two lines at a join is small. Must be > 0.',
          ),
        'bufferSegments?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'If bufferMetres is specified, the number of line segments used in each quadrant to approximate the curve for round end-cap and join styles. Must be > 0.',
          ),
        'callback?': type('string').describe(
          'The callback function a JSON result format would be wrapped in to support Ajax requests.',
        ),
        'failureRedirectUrl?': type('string').describe(
          'The url to redirect if the geomark could not be created. The URL will include a <fieldName>_Error parameter with the error message for the field that caused the error.',
        ),
        'format?': type(
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
        ).describe('The file format name extension of the input geometry.'),
        'multiple?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('false | true')
          .describe(
            'Boolean flag indicating if multiple geometries are to be used for the geomark (true) or only a single geometry from the first geometry (false).',
          ),
        'redirectUrl?': type('string').describe(
          'The optional external URL to redirect the user to when the geomark is created rather than showing the geomark info page. The geomarkId and geomarkUrl query string parameters will be added to the redirectUrl so that the target application gets a reference to the geomark.',
        ),
        'resultFormat?': type(
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
        ).describe('The file format the geomark info resource should be returned using.'),
        'srid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911')
          .describe(
            'The srid of the coordinate system the input geometries are in. If the file includes a coordinate system definition that will be used.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId.:fileFormatExtension',
    sValidator(
      'param',
      type({
        geomarkId: 'string',
        fileFormatExtension:
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
      }),
    ),
    sValidator(
      'query',
      type({
        'srid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/boundingBox.:fileFormatExtension',
    sValidator(
      'param',
      type({
        geomarkId: 'string',
        fileFormatExtension:
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
      }),
    ),
    sValidator(
      'query',
      type({
        'srid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/feature.:fileFormatExtension',
    sValidator(
      'param',
      type({
        geomarkId: 'string',
        fileFormatExtension:
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
      }),
    ),
    sValidator(
      'query',
      type({
        'srid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/parts.:fileFormatExtension',
    sValidator(
      'param',
      type({
        geomarkId: 'string',
        fileFormatExtension:
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
      }),
    ),
    sValidator(
      'query',
      type({
        'srid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/point.:fileFormatExtension',
    sValidator(
      'param',
      type({
        geomarkId: 'string',
        fileFormatExtension:
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
      }),
    ),
    sValidator(
      'query',
      type({
        'srid?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
