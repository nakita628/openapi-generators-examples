import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const geomarksHandler = new Hono()
  .post(
    '/geomarks/copy',
    sValidator(
      'query',
      v.object({
        geomarkUrl: v.string(),
        resultFormat: v.optional(
          v.picklist(['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt']),
        ),
        allowOverlap: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            v.union([v.literal(false), v.literal(true)]),
          ),
          'false',
        ),
        callback: v.optional(v.string()),
        redirectUrl: v.optional(v.string()),
        failureRedirectUrl: v.optional(v.string()),
        bufferMetres: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        bufferJoin: v.optional(v.picklist(['ROUND', 'MITRE', 'BEVEL']), 'ROUND'),
        bufferCap: v.optional(v.picklist(['ROUND', 'SQUARE', 'FLAT']), 'ROUND'),
        bufferMitreLimit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        bufferSegments: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '8',
          ),
          v.metadata({ default: 8 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geomarks/new',
    sValidator(
      'form',
      v.object({
        allowOverlap: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(false), v.literal(true)]),
            ),
            'false',
          ),
          v.description('When multiple=true select this option to allow overlapping geometries'),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The binary or character content representing the geometry or geometries',
            ),
          ),
        ),
        bufferCap: v.pipe(
          v.optional(v.picklist(['ROUND', 'SQUARE', 'FLAT']), 'ROUND'),
          v.description(
            'If bufferMetres is specified, The style of buffer to use at the ends of a buffered line.',
          ),
        ),
        bufferJoin: v.pipe(
          v.optional(v.picklist(['ROUND', 'MITRE', 'BEVEL']), 'ROUND'),
          v.description(
            'If bufferMetres is specified, The style of buffer to use for joins between the line segments for lines and polygons.',
          ),
        ),
        bufferMetres: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'The amount to buffer the geometry in metres, must only contain numerical digits (e.g 10). Leave blank and no buffer will be added to input geometries. If blank then any Point, LineString, MultiPoint and MultiLineString geometries will be ignored.',
            ),
          ),
        ),
        bufferMitreLimit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '5',
          ),
          v.description(
            'If bufferMetres is specified, the maximum ratio of distance from the original geometry to a mitre buffer point and the buffer amount. If the ratio is greater than this a bevel will be used instead. This prevents infinite distances when the angle between the two lines at a join is small. Must be > 0.',
          ),
          v.metadata({ default: 5 }),
        ),
        bufferSegments: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '8',
          ),
          v.description(
            'If bufferMetres is specified, the number of line segments used in each quadrant to approximate the curve for round end-cap and join styles. Must be > 0.',
          ),
          v.metadata({ default: 8 }),
        ),
        callback: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The callback function a JSON result format would be wrapped in to support Ajax requests.',
            ),
          ),
        ),
        failureRedirectUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The url to redirect if the geomark could not be created. The URL will include a <fieldName>_Error parameter with the error message for the field that caused the error.',
            ),
          ),
        ),
        format: v.optional(
          v.pipe(
            v.picklist([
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
            v.description('The file format name extension of the input geometry.'),
          ),
        ),
        multiple: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(false), v.literal(true)]),
            ),
            'false',
          ),
          v.description(
            'Boolean flag indicating if multiple geometries are to be used for the geomark (true) or only a single geometry from the first geometry (false).',
          ),
        ),
        redirectUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional external URL to redirect the user to when the geomark is created rather than showing the geomark info page. The geomarkId and geomarkUrl query string parameters will be added to the redirectUrl so that the target application gets a reference to the geomark.',
            ),
          ),
        ),
        resultFormat: v.optional(
          v.pipe(
            v.picklist([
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
            v.description('The file format the geomark info resource should be returned using.'),
          ),
        ),
        srid: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.description(
            'The srid of the coordinate system the input geometries are in. If the file includes a coordinate system definition that will be used.',
          ),
          v.metadata({ default: 4326 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId.:fileFormatExtension',
    sValidator(
      'param',
      v.object({
        geomarkId: v.string(),
        fileFormatExtension: v.picklist([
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
      v.object({
        srid: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/boundingBox.:fileFormatExtension',
    sValidator(
      'param',
      v.object({
        geomarkId: v.string(),
        fileFormatExtension: v.picklist([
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
      v.object({
        srid: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/feature.:fileFormatExtension',
    sValidator(
      'param',
      v.object({
        geomarkId: v.string(),
        fileFormatExtension: v.picklist([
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
      v.object({
        srid: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/parts.:fileFormatExtension',
    sValidator(
      'param',
      v.object({
        geomarkId: v.string(),
        fileFormatExtension: v.picklist([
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
      v.object({
        srid: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/point.:fileFormatExtension',
    sValidator(
      'param',
      v.object({
        geomarkId: v.string(),
        fileFormatExtension: v.picklist([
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
      v.object({
        srid: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
