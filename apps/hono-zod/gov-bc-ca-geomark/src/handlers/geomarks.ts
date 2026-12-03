import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const geomarksHandler = new Hono()
  .post(
    '/geomarks/copy',
    sValidator(
      'query',
      z.object({
        geomarkUrl: z.string(),
        resultFormat: z
          .enum(['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'])
          .exactOptional(),
        allowOverlap: z
          .stringbool()
          .pipe(z.union([z.literal(false), z.literal(true)]))
          .default(false)
          .exactOptional(),
        callback: z.string().exactOptional(),
        redirectUrl: z.string().exactOptional(),
        failureRedirectUrl: z.string().exactOptional(),
        bufferMetres: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        bufferJoin: z.enum(['ROUND', 'MITRE', 'BEVEL']).default('ROUND').exactOptional(),
        bufferCap: z.enum(['ROUND', 'SQUARE', 'FLAT']).default('ROUND').exactOptional(),
        bufferMitreLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(5)
          .exactOptional(),
        bufferSegments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(8)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geomarks/new',
    sValidator(
      'form',
      z.object({
        allowOverlap: z
          .stringbool()
          .pipe(z.union([z.literal(false), z.literal(true)]))
          .default(false)
          .meta({
            description: 'When multiple=true select this option to allow overlapping geometries',
          })
          .exactOptional(),
        body: z
          .string()
          .meta({
            description: 'The binary or character content representing the geometry or geometries',
          })
          .exactOptional(),
        bufferCap: z
          .enum(['ROUND', 'SQUARE', 'FLAT'])
          .default('ROUND')
          .meta({
            description:
              'If bufferMetres is specified, The style of buffer to use at the ends of a buffered line.',
          })
          .exactOptional(),
        bufferJoin: z
          .enum(['ROUND', 'MITRE', 'BEVEL'])
          .default('ROUND')
          .meta({
            description:
              'If bufferMetres is specified, The style of buffer to use for joins between the line segments for lines and polygons.',
          })
          .exactOptional(),
        bufferMetres: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'The amount to buffer the geometry in metres, must only contain numerical digits (e.g 10). Leave blank and no buffer will be added to input geometries. If blank then any Point, LineString, MultiPoint and MultiLineString geometries will be ignored.',
          })
          .exactOptional(),
        bufferMitreLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(5)
          .meta({
            description:
              'If bufferMetres is specified, the maximum ratio of distance from the original geometry to a mitre buffer point and the buffer amount. If the ratio is greater than this a bevel will be used instead. This prevents infinite distances when the angle between the two lines at a join is small. Must be > 0.',
          })
          .exactOptional(),
        bufferSegments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(8)
          .meta({
            description:
              'If bufferMetres is specified, the number of line segments used in each quadrant to approximate the curve for round end-cap and join styles. Must be > 0.',
          })
          .exactOptional(),
        callback: z
          .string()
          .meta({
            description:
              'The callback function a JSON result format would be wrapped in to support Ajax requests.',
          })
          .exactOptional(),
        failureRedirectUrl: z
          .string()
          .meta({
            description:
              'The url to redirect if the geomark could not be created. The URL will include a <fieldName>_Error parameter with the error message for the field that caused the error.',
          })
          .exactOptional(),
        format: z
          .enum(['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'])
          .meta({ description: 'The file format name extension of the input geometry.' })
          .exactOptional(),
        multiple: z
          .stringbool()
          .pipe(z.union([z.literal(false), z.literal(true)]))
          .default(false)
          .meta({
            description:
              'Boolean flag indicating if multiple geometries are to be used for the geomark (true) or only a single geometry from the first geometry (false).',
          })
          .exactOptional(),
        redirectUrl: z
          .string()
          .meta({
            description:
              'The optional external URL to redirect the user to when the geomark is created rather than showing the geomark info page. The geomarkId and geomarkUrl query string parameters will be added to the redirectUrl so that the target application gets a reference to the geomark.',
          })
          .exactOptional(),
        resultFormat: z
          .enum(['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'])
          .meta({
            description: 'The file format the geomark info resource should be returned using.',
          })
          .exactOptional(),
        srid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .meta({
            description:
              'The srid of the coordinate system the input geometries are in. If the file includes a coordinate system definition that will be used.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId.:fileFormatExtension',
    sValidator(
      'param',
      z.object({
        geomarkId: z.string(),
        fileFormatExtension: z.enum([
          'json',
          'xml',
          'kml',
          'kmz',
          'shp',
          'shpz',
          'geojson',
          'gml',
          'gpkg',
          'wkt',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        srid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/boundingBox.:fileFormatExtension',
    sValidator(
      'param',
      z.object({
        geomarkId: z.string(),
        fileFormatExtension: z.enum([
          'json',
          'xml',
          'kml',
          'kmz',
          'shp',
          'shpz',
          'geojson',
          'gml',
          'gpkg',
          'wkt',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        srid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/feature.:fileFormatExtension',
    sValidator(
      'param',
      z.object({
        geomarkId: z.string(),
        fileFormatExtension: z.enum([
          'json',
          'xml',
          'kml',
          'kmz',
          'shp',
          'shpz',
          'geojson',
          'gml',
          'gpkg',
          'wkt',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        srid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/parts.:fileFormatExtension',
    sValidator(
      'param',
      z.object({
        geomarkId: z.string(),
        fileFormatExtension: z.enum([
          'json',
          'xml',
          'kml',
          'kmz',
          'shp',
          'shpz',
          'geojson',
          'gml',
          'gpkg',
          'wkt',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        srid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/point.:fileFormatExtension',
    sValidator(
      'param',
      z.object({
        geomarkId: z.string(),
        fileFormatExtension: z.enum([
          'json',
          'xml',
          'kml',
          'kmz',
          'shp',
          'shpz',
          'geojson',
          'gml',
          'gpkg',
          'wkt',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        srid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
