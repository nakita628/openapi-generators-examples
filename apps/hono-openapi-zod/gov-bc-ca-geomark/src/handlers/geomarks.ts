import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const geomarksHandler = new Hono()
  .post(
    '/geomarks/copy',
    describeRoute({
      description:
        'The source geomarks can be specified by with the geomarkUrl parameter.  Repeat the parameter if sourcing from multiple geomarks',
      responses: {
        '200': { description: 'If the geomark was created via a web service call.' },
        '302': {
          description:
            'If the geomark was created and a redirectUrl was specified then the response will redirect to the redirectUrl with the query string parameters geomarkId and geomarkUrl of the created geomark.\n\nAdditional reasons for this status code can be found in the [Geomark Web Service Developer Guide](https://apps.gov.bc.ca/pub/geomark/docs/rest-api/)',
        },
        '400': {
          description:
            "**Couldn't create Geomark.**\n\nPossible reasons:\n\n* No Polygon, Multi-Polygon, or folder(set) of Polygons provided.\n* A point or line was provided without a buffer width.\n\nAdditional reasons for this status code can be found in the [Geomark Web Service Developer Guide](https://apps.gov.bc.ca/pub/geomark/docs/rest-api/)",
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary:
        'Create a new geomark by copying the geometries from one or more existing geomarks from the current server.',
      tags: ['create'],
    }),
    validator(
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
    describeRoute({
      description:
        "Create a new geomark from the geometries read from the 'body' parameter or file.",
      responses: {
        '200': { description: 'If the geomark was created via a web service call.' },
        '302': {
          description:
            'If the geomark was created and a redirectUrl was specified then the response will redirect to the redirectUrl with the query string parameters geomarkId and geomarkUrl of the created geomark.\n\nAdditional reasons for this status code can be found in the [Geomark Web Service Developer Guide](https://apps.gov.bc.ca/pub/geomark/docs/rest-api/)',
        },
        '400': {
          description:
            "**Couldn't create Geomark.**\n\nPossible reasons:\n\n* No Polygon, Multi-Polygon, or folder(set) of Polygons provided.\n* A point or line was provided without a buffer width.\n\nAdditional reasons for this status code can be found in the [Geomark Web Service Developer Guide](https://apps.gov.bc.ca/pub/geomark/docs/rest-api/)",
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Create a new geomark',
      tags: ['create'],
    }),
    validator(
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
    describeRoute({
      description:
        'The attribution can be downloaded as a info file format. The download files can then be processed by a client application to access the geomark info fields and to get the URLs to the geometry download resources.',
      responses: {
        '200': {
          description:
            'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
        },
        '404': {
          description:
            '**The geomark <geomarkId> could not be found.**\n\nCheck for extra characters on the end of the URL. The geomark may have expired and been deleted.',
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Get information about a particular geomark',
      tags: ['info'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'The source geomarks can be specified by with the geomarkUrl parameter.  Repeat the parameter if sourcing from multiple geomarks',
      responses: {
        '200': {
          description:
            'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
        },
        '400': {
          description:
            '**Coordinate system with srid = <srid> is not supported.**\n\nCheck the list of supported [coordinate systems](https://apps.gov.bc.ca/pub/geomark/docs/coordinateSystems.html).',
        },
        '404': {
          description:
            '**The geomark <geomarkId> could not be found.**\n\nCheck for extra characters on the end of the URL. The geomark may have expired and been deleted.',
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Gets the bounding box of the geomark',
      tags: ['boundingBox'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'The geomark feature resource returns a single spatial feature with either a single (Point, LineString, Polygon) or multi-part geometry (MultiPoint, MultiLineString, MultiPolygon) and the geomark attribution.  The geometry and attribution can be downloaded as a spatial download file format in a supported coordinate system. The download files can then be used in a desktop GIS application (e.g. ArcMap), Google Earth or a web mapping application.',
      responses: {
        '200': {
          description:
            'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
        },
        '400': {
          description:
            '**Coordinate system with srid = <srid> is not supported.**\n\nCheck the list of supported [coordinate systems](https://apps.gov.bc.ca/pub/geomark/docs/coordinateSystems.html).',
        },
        '404': {
          description:
            '**The geomark <geomarkId> could not be found.**\n\nCheck for extra characters on the end of the URL. The geomark may have expired and been deleted.',
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Get the feature and attribution of the geomark',
      tags: ['feature'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        "The geomark parts resource returns a one or more spatial features. One for each part of the Geomark's geomerty. Each part contains a single (Point, LineString, Polygon) geometry and the geomark attribution.",
      responses: {
        '200': {
          description:
            'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
        },
        '400': {
          description:
            '**Coordinate system with srid = <srid> is not supported.**\n\nCheck the list of supported [coordinate systems](https://apps.gov.bc.ca/pub/geomark/docs/coordinateSystems.html).',
        },
        '404': {
          description:
            '**The geomark <geomarkId> could not be found.**\n\nCheck for extra characters on the end of the URL. The geomark may have expired and been deleted.',
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Get the individual geometries within a multi-part geometry',
      tags: ['parts'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'The geomark point resource returns a single spatial feature with a single Point and the geomark attribution.  The point geometry will be created from the first geometry part of the Geomark. Point geomarks will return the first Point part in the geomark.  LineString geomarks will return the first coordinate of the first LineString part in the geomark. Polygon geomarks will return the centroid or another point inside the first Polygon part in the geomark. The geometry and attribution can be downloaded as a spatial download file format in a supported coordinate system. The download files can then be used in a desktop GIS application (e.g. ArcMap), Google Earth or a web mapping application.',
      responses: {
        '200': {
          description:
            'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
        },
        '400': {
          description:
            '**Coordinate system with srid = <srid> is not supported.**\n\nCheck the list of supported [coordinate systems](https://apps.gov.bc.ca/pub/geomark/docs/coordinateSystems.html).',
        },
        '404': {
          description:
            '**The geomark <geomarkId> could not be found.**\n\nCheck for extra characters on the end of the URL. The geomark may have expired and been deleted.',
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Gets a single spatial point representative of the geomark.',
      tags: ['point'],
    }),
    validator(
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
    validator(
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
