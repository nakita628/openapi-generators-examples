import { t, type UnwrapSchema } from 'elysia'

export const GeomarksModel = {
  postGeomarksCopyQuery: t.Object({
    geomarkUrl: t.String(),
    resultFormat: t.Optional(
      t.UnionEnum(['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'], {
        default: undefined,
      }),
    ),
    allowOverlap: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('false'), t.Literal('true')]),
            t.Union([t.Literal(false), t.Literal(true)], { default: false }),
          ]),
        )
        .Decode((v): false | true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    callback: t.Optional(t.String()),
    redirectUrl: t.Optional(t.String()),
    failureRedirectUrl: t.Optional(t.String()),
    bufferMetres: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    bufferJoin: t.Optional(t.UnionEnum(['ROUND', 'MITRE', 'BEVEL'], { default: 'ROUND' })),
    bufferCap: t.Optional(t.UnionEnum(['ROUND', 'SQUARE', 'FLAT'], { default: 'ROUND' })),
    bufferMitreLimit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 5 })),
    bufferSegments: t.Optional(t.Integer({ maximum: 9007199254740991, default: 8 })),
  }),
  postGeomarksNewBody: t.Object({
    allowOverlap: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('false'), t.Literal('true')]),
            t.Union([t.Literal(false), t.Literal(true)], {
              description: 'When multiple=true select this option to allow overlapping geometries',
              default: false,
            }),
          ]),
        )
        .Decode((v): false | true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    body: t.Optional(
      t.String({
        description: 'The binary or character content representing the geometry or geometries',
      }),
    ),
    bufferCap: t.Optional(
      t.UnionEnum(['ROUND', 'SQUARE', 'FLAT'], {
        description:
          'If bufferMetres is specified, The style of buffer to use at the ends of a buffered line.',
        default: 'ROUND',
      }),
    ),
    bufferJoin: t.Optional(
      t.UnionEnum(['ROUND', 'MITRE', 'BEVEL'], {
        description:
          'If bufferMetres is specified, The style of buffer to use for joins between the line segments for lines and polygons.',
        default: 'ROUND',
      }),
    ),
    bufferMetres: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The amount to buffer the geometry in metres, must only contain numerical digits (e.g 10). Leave blank and no buffer will be added to input geometries. If blank then any Point, LineString, MultiPoint and MultiLineString geometries will be ignored.',
      }),
    ),
    bufferMitreLimit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If bufferMetres is specified, the maximum ratio of distance from the original geometry to a mitre buffer point and the buffer amount. If the ratio is greater than this a bevel will be used instead. This prevents infinite distances when the angle between the two lines at a join is small. Must be > 0.',
        default: 5,
      }),
    ),
    bufferSegments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If bufferMetres is specified, the number of line segments used in each quadrant to approximate the curve for round end-cap and join styles. Must be > 0.',
        default: 8,
      }),
    ),
    callback: t.Optional(
      t.String({
        description:
          'The callback function a JSON result format would be wrapped in to support Ajax requests.',
      }),
    ),
    failureRedirectUrl: t.Optional(
      t.String({
        description:
          'The url to redirect if the geomark could not be created. The URL will include a <fieldName>_Error parameter with the error message for the field that caused the error.',
      }),
    ),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'], {
        description: 'The file format name extension of the input geometry.',
        default: undefined,
      }),
    ),
    multiple: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('false'), t.Literal('true')]),
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'Boolean flag indicating if multiple geometries are to be used for the geomark (true) or only a single geometry from the first geometry (false).',
              default: false,
            }),
          ]),
        )
        .Decode((v): false | true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    redirectUrl: t.Optional(
      t.String({
        description:
          'The optional external URL to redirect the user to when the geomark is created rather than showing the geomark info page. The geomarkId and geomarkUrl query string parameters will be added to the redirectUrl so that the target application gets a reference to the geomark.',
      }),
    ),
    resultFormat: t.Optional(
      t.UnionEnum(['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'], {
        description: 'The file format the geomark info resource should be returned using.',
        default: undefined,
      }),
    ),
    srid: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911], {
              description:
                'The srid of the coordinate system the input geometries are in. If the file includes a coordinate system definition that will be used.',
              default: 4326,
            }),
          ]),
        )
        .Decode((v): 4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
  getGeomarksByGeomarkIdBoundingBoxByFileFormatExtensionParams: t.Object({
    geomarkId: t.String(),
    fileFormatExtension: t.UnionEnum(
      ['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'],
      { default: undefined },
    ),
  }),
  getGeomarksByGeomarkIdBoundingBoxByFileFormatExtensionQuery: t.Object({
    srid: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911], { default: 4326 }),
          ]),
        )
        .Decode((v): 4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
  getGeomarksByGeomarkIdFeatureByFileFormatExtensionParams: t.Object({
    geomarkId: t.String(),
    fileFormatExtension: t.UnionEnum(
      ['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'],
      { default: undefined },
    ),
  }),
  getGeomarksByGeomarkIdFeatureByFileFormatExtensionQuery: t.Object({
    srid: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911], { default: 4326 }),
          ]),
        )
        .Decode((v): 4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
  getGeomarksByGeomarkIdPartsByFileFormatExtensionParams: t.Object({
    geomarkId: t.String(),
    fileFormatExtension: t.UnionEnum(
      ['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'],
      { default: undefined },
    ),
  }),
  getGeomarksByGeomarkIdPartsByFileFormatExtensionQuery: t.Object({
    srid: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911], { default: 4326 }),
          ]),
        )
        .Decode((v): 4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
  getGeomarksByGeomarkIdPointByFileFormatExtensionParams: t.Object({
    geomarkId: t.String(),
    fileFormatExtension: t.UnionEnum(
      ['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'],
      { default: undefined },
    ),
  }),
  getGeomarksByGeomarkIdPointByFileFormatExtensionQuery: t.Object({
    srid: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911], { default: 4326 }),
          ]),
        )
        .Decode((v): 4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
} as const

export type GeomarksModel = {
  [k in keyof typeof GeomarksModel]: UnwrapSchema<(typeof GeomarksModel)[k]>
}
