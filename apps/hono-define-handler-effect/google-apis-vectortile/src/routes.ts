import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BasemapZOrderSchema = Schema.Struct({
  zGrade: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The second most significant component of the ordering of a component to be rendered onto the basemap.',
    }),
  ),
  zPlane: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The most significant component of the ordering of a component to be rendered onto the basemap.',
    }),
  ),
  zWithinGrade: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The least significant component of the ordering of a component to be rendered onto the basemap.',
    }),
  ),
}).annotate({
  description:
    'Metadata necessary to determine the ordering of a particular basemap element relative to others. To render the basemap correctly, sort by z-plane, then z-grade, then z-within-grade.',
})

export type BasemapZOrder = Schema.Schema.Type<typeof BasemapZOrderSchema>

export const Vertex2DListSchema = Schema.Struct({
  xOffsets: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'List of x-offsets in local tile coordinates.',
    }),
  ),
  yOffsets: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'List of y-offsets in local tile coordinates.',
    }),
  ),
}).annotate({
  description:
    '2D vertex list used for lines and areas. Each entry represents an offset from the previous one in local tile coordinates. The first entry is offset from (0, 0). For example, the list of vertices [(1,1), (2, 2), (1, 2)] would be encoded in vertex offsets as [(1, 1), (1, 1), (-1, 0)].',
})

export type Vertex2DList = Schema.Schema.Type<typeof Vertex2DListSchema>

export const AreaSchema = Schema.Struct({
  basemapZOrder: Schema.optionalKey(
    BasemapZOrderSchema.annotate({
      description:
        'The z-order of this geometry when rendered on a flat basemap. Geometry with a lower z-order should be rendered beneath geometry with a higher z-order. This z-ordering does not imply anything about the altitude of the area relative to the ground, but it can be used to prevent z-fighting. Unlike Area.z_order this can be used to compare with Line.basemap_z_order, and in fact may yield more accurate rendering (where a line may be rendered beneath an area).',
    }),
  ),
  hasExternalEdges: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the polygon is not entirely internal to the feature that it belongs to: that is, some of the edges are bordering another feature.',
    }),
  ),
  internalEdges: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'When has_external_edges is true, the polygon has some edges that border another feature. This field indicates the internal edges that do not border another feature. Each value is an index into the vertices array, and denotes the start vertex of the internal edge (the next vertex in the boundary loop is the end of the edge). If the selected vertex is the last vertex in the boundary loop, then the edge between that vertex and the starting vertex of the loop is internal. This field may be used for styling. For example, building parapets could be placed only on the external edges of a building polygon, or water could be lighter colored near the external edges of a body of water. If has_external_edges is false, all edges are internal and this field will be empty.',
    }),
  ),
  loopBreaks: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Identifies the boundary loops of the polygon. Only set for INDEXED_TRIANGLE polygons. Each value is an index into the vertices array indicating the beginning of a loop. For instance, values of [2, 5] would indicate loop_data contained 3 loops with indices 0-1, 2-4, and 5-end. This may be used in conjunction with the internal_edges field for styling polygon boundaries. Note that an edge may be on a polygon boundary but still internal to the feature. For example, a feature split across multiple tiles will have an internal polygon boundary edge along the edge of the tile.',
    }),
  ),
  triangleIndices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'When the polygon encoding is of type INDEXED_TRIANGLES, this contains the indices of the triangle vertices in the vertex_offsets field. There are 3 vertex indices per triangle.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TRIANGLE_FAN', 'INDEXED_TRIANGLES', 'TRIANGLE_STRIP']).annotate({
      description: 'The polygon encoding type used for this area.',
    }),
  ),
  vertexOffsets: Schema.optionalKey(
    Vertex2DListSchema.annotate({
      description: 'The vertices present in the polygon defining the area.',
    }),
  ),
  zOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The z-ordering of this area. Areas with a lower z-order should be rendered beneath areas with a higher z-order. This z-ordering does not imply anything about the altitude of the line relative to the ground, but it can be used to prevent z-fighting during rendering on the client. This z-ordering can only be used to compare areas, and cannot be compared with the z_order field in the Line message. The z-order may be negative or zero. Prefer Area.basemap_z_order.',
    }),
  ),
}).annotate({
  description:
    'Represents an area. Used to represent regions such as water, parks, etc. Next ID: 10',
})

export type Area = Schema.Schema.Type<typeof AreaSchema>

export const ExtrudedAreaSchema = Schema.Struct({
  area: Schema.optionalKey(
    AreaSchema.annotate({
      description: 'The area representing the footprint of the extruded area.',
    }),
  ),
  maxZ: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The z-value in local tile coordinates where the extruded area ends.',
    }),
  ),
  minZ: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The z-value in local tile coordinates where the extruded area begins. This is non-zero for extruded areas that begin off the ground. For example, a building with a skybridge may have an extruded area component with a non-zero min_z.',
    }),
  ),
}).annotate({
  description:
    'Represents a height-extruded area: a 3D prism with a constant X-Y plane cross section. Used to represent extruded buildings. A single building may consist of several extruded areas. The min_z and max_z fields are scaled to the size of the tile. An extruded area with a max_z value of 4096 has the same height as the width of the tile that it is on.',
})

export type ExtrudedArea = Schema.Schema.Type<typeof ExtrudedAreaSchema>

export const LineSchema = Schema.Struct({
  basemapZOrder: Schema.optionalKey(
    BasemapZOrderSchema.annotate({
      description:
        'The z-order of this geometry when rendered on a flat basemap. Geometry with a lower z-order should be rendered beneath geometry with a higher z-order. This z-ordering does not imply anything about the altitude of the area relative to the ground, but it can be used to prevent z-fighting. Unlike Line.z_order this can be used to compare with Area.basemap_z_order, and in fact may yield more accurate rendering (where a line may be rendered beneath an area).',
    }),
  ),
  vertexOffsets: Schema.optionalKey(
    Vertex2DListSchema.annotate({ description: 'The vertices present in the polyline.' }),
  ),
  zOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The z-order of the line. Lines with a lower z-order should be rendered beneath lines with a higher z-order. This z-ordering does not imply anything about the altitude of the area relative to the ground, but it can be used to prevent z-fighting during rendering on the client. In general, larger and more important road features will have a higher z-order line associated with them. This z-ordering can only be used to compare lines, and cannot be compared with the z_order field in the Area message. The z-order may be negative or zero. Prefer Line.basemap_z_order.',
    }),
  ),
}).annotate({
  description:
    'Represents a 2D polyline. Used to represent segments such as roads, train tracks, etc.',
})

export type Line = Schema.Schema.Type<typeof LineSchema>

export const TriangleStripSchema = Schema.Struct({
  vertexIndices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Index into the vertex_offset array representing the next vertex in the triangle strip.',
    }),
  ),
}).annotate({
  description:
    'Represents a strip of triangles. Each triangle uses the last edge of the previous one. The following diagram shows an example of a triangle strip, with each vertex labeled with its index in the vertex_index array. (1)-----(3) / \\ / \\ / \\ / \\ / \\ / \\ (0)-----(2)-----(4) Vertices may be in either clockwise or counter-clockwise order.',
})

export type TriangleStrip = Schema.Schema.Type<typeof TriangleStripSchema>

export const Vertex3DListSchema = Schema.Struct({
  xOffsets: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'List of x-offsets in local tile coordinates.',
    }),
  ),
  yOffsets: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'List of y-offsets in local tile coordinates.',
    }),
  ),
  zOffsets: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'List of z-offsets in local tile coordinates.',
    }),
  ),
}).annotate({
  description:
    '3D vertex list used for modeled volumes. Each entry represents an offset from the previous one in local tile coordinates. The first coordinate is offset from (0, 0, 0).',
})

export type Vertex3DList = Schema.Schema.Type<typeof Vertex3DListSchema>

export const ModeledVolumeSchema = Schema.Struct({
  strips: Schema.optionalKey(
    Schema.Array(TriangleStripSchema).annotate({
      description: 'The triangle strips present in this mesh.',
    }),
  ),
  vertexOffsets: Schema.optionalKey(
    Vertex3DListSchema.annotate({
      description: 'The vertices present in the mesh defining the modeled volume.',
    }),
  ),
}).annotate({
  description: 'Represents a modeled volume in 3D space. Used to represent 3D buildings.',
})

export type ModeledVolume = Schema.Schema.Type<typeof ModeledVolumeSchema>

export const GeometrySchema = Schema.Struct({
  areas: Schema.optionalKey(
    Schema.Array(AreaSchema).annotate({ description: 'The areas present in this geometry.' }),
  ),
  extrudedAreas: Schema.optionalKey(
    Schema.Array(ExtrudedAreaSchema).annotate({
      description:
        'The extruded areas present in this geometry. Not populated if modeled_volumes are included in this geometry unless always_include_building_footprints is set in GetFeatureTileRequest, in which case the client should decide which (extruded areas or modeled volumes) should be used (they should not be rendered together).',
    }),
  ),
  lines: Schema.optionalKey(
    Schema.Array(LineSchema).annotate({ description: 'The lines present in this geometry.' }),
  ),
  modeledVolumes: Schema.optionalKey(
    Schema.Array(ModeledVolumeSchema).annotate({
      description:
        'The modeled volumes present in this geometry. Not populated unless enable_modeled_volumes has been set in GetFeatureTileRequest.',
    }),
  ),
}).annotate({
  description:
    'Represents the geometry of a feature, that is, the shape that it has on the map. The local tile coordinate system has the origin at the north-west (upper-left) corner of the tile, and is scaled to 4096 units across each edge. The height (Z) axis has the same scale factor: an extruded area with a max_z value of 4096 has the same height as the width of the tile that it is on. There is no clipping boundary, so it is possible that some coordinates will lie outside the tile boundaries.',
})

export type Geometry = Schema.Schema.Type<typeof GeometrySchema>

export const RelationSchema = Schema.Struct({
  relatedFeatureIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Zero-based index to look up the related feature from the list of features in the tile.',
    }),
  ),
  relationType: Schema.optionalKey(
    Schema.Literals(['RELATION_TYPE_UNSPECIFIED', 'OCCUPIES', 'PRIMARILY_OCCUPIED_BY']).annotate({
      description: 'Relation type between the origin feature to the related feature.',
    }),
  ),
}).annotate({
  description:
    'Represents a relation to another feature in the tile. For example, a building might be occupied by a given POI. The related feature can be retrieved using the related feature index.',
})

export type Relation = Schema.Schema.Type<typeof RelationSchema>

export const RoadInfoSchema = Schema.Struct({
  isPrivate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Road has signage discouraging or prohibiting use by the general public. E.g., roads with signs that say "Private", or "No trespassing."',
    }),
  ),
}).annotate({ description: 'Extra metadata relating to roads.' })

export type RoadInfo = Schema.Schema.Type<typeof RoadInfoSchema>

export const SegmentInfoSchema = Schema.Struct({
  roadInfo: Schema.optionalKey(
    RoadInfoSchema.annotate({ description: 'Metadata for features with the ROAD FeatureType.' }),
  ),
}).annotate({ description: 'Extra metadata relating to segments.' })

export type SegmentInfo = Schema.Schema.Type<typeof SegmentInfoSchema>

export const FeatureSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized name of this feature. Currently only returned for roads.',
    }),
  ),
  geometry: Schema.optionalKey(
    GeometrySchema.annotate({
      description:
        'The geometry of this feature, representing the space that it occupies in the world.',
    }),
  ),
  placeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Place ID of this feature, suitable for use in Places API details requests.',
    }),
  ),
  relations: Schema.optionalKey(
    Schema.Array(RelationSchema).annotate({ description: 'Relations to other features.' }),
  ),
  segmentInfo: Schema.optionalKey(
    SegmentInfoSchema.annotate({
      description: 'Metadata for features with the SEGMENT FeatureType.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'FEATURE_TYPE_UNSPECIFIED',
      'STRUCTURE',
      'BAR',
      'BANK',
      'LODGING',
      'CAFE',
      'RESTAURANT',
      'EVENT_VENUE',
      'TOURIST_DESTINATION',
      'SHOPPING',
      'SCHOOL',
      'SEGMENT',
      'ROAD',
      'LOCAL_ROAD',
      'ARTERIAL_ROAD',
      'HIGHWAY',
      'CONTROLLED_ACCESS_HIGHWAY',
      'FOOTPATH',
      'RAIL',
      'FERRY',
      'REGION',
      'PARK',
      'BEACH',
      'FOREST',
      'POLITICAL',
      'ADMINISTRATIVE_AREA1',
      'LOCALITY',
      'SUBLOCALITY',
      'WATER',
    ]).annotate({ description: 'The type of this feature.' }),
  ),
}).annotate({ description: 'A feature representing a single geographic entity.' })

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const TileCoordinatesSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Required. The x coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Required. The y coordinate.' }),
  ),
  zoom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The Google Maps API zoom level.',
    }),
  ),
}).annotate({
  description:
    'Global tile coordinates. Global tile coordinates reference a specific tile on the map at a specific zoom level. The origin of this coordinate system is always at the northwest corner of the map, with x values increasing from west to east and y values increasing from north to south. Tiles are indexed using x, y coordinates from that origin. The zoom level containing the entire world in a tile is 0, and it increases as you zoom in. Zoom level n + 1 will contain 4 times as many tiles as zoom level n. The zoom level controls the level of detail of the data that is returned. In particular, this affects the set of feature types returned, their density, and geometry simplification. The exact tile contents may change over time, but care will be taken to keep supporting the most important use cases. For example, zoom level 15 shows roads for orientation and planning in the local neighborhood and zoom level 17 shows buildings to give users on foot a sense of situational awareness.',
})

export type TileCoordinates = Schema.Schema.Type<typeof TileCoordinatesSchema>

export const ProviderInfoSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Attribution string for this provider. This string is not localized.',
    }),
  ),
}).annotate({
  description:
    'Information about the data providers that should be included in the attribution string shown by the client.',
})

export type ProviderInfo = Schema.Schema.Type<typeof ProviderInfoSchema>

export const FeatureTileSchema = Schema.Struct({
  coordinates: Schema.optionalKey(
    TileCoordinatesSchema.annotate({
      description: 'The global tile coordinates that uniquely identify this tile.',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Array(FeatureSchema).annotate({ description: 'Features present on this map tile.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Resource name of the tile. The tile resource name is prefixed by its collection ID `tiles/` followed by the resource ID, which encodes the tile's global x and y coordinates and zoom level as `@,,z`. For example, `tiles/@1,2,3z`.",
    }),
  ),
  providers: Schema.optionalKey(
    Schema.Array(ProviderInfoSchema).annotate({
      description: 'Data providers for the data contained in this tile.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['STATUS_OK', 'STATUS_OK_DATA_UNCHANGED']).annotate({
      description: 'Tile response status code to support tile caching.',
    }),
  ),
  versionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque value, usually less than 30 characters, that contains version info about this tile and the data that was used to generate it. The client should store this value in its tile cache and pass it back to the API in the client_tile_version_id field of subsequent tile requests in order to enable the API to detect when the new tile would be the same as the one the client already has in its cache. Also see STATUS_OK_DATA_UNCHANGED.',
    }),
  ),
}).annotate({
  description:
    'A tile containing information about the map features located in the region it covers.',
})

export type FeatureTile = Schema.Schema.Type<typeof FeatureTileSchema>

export const RowSchema = Schema.Struct({
  altitudeDiffs: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The difference between each successive pair of altitudes, from west to east. The first, westmost point, is just the altitude rather than a diff. The units are specified by the altitude_multiplier parameter above; the value in meters is given by altitude_multiplier * altitude_diffs[n]. The altitude row (in metres above sea level) can be reconstructed with: a[0] = altitude_diffs[0] * altitude_multiplier when n > 0, a[n] = a[n-1] + altitude_diffs[n-1] * altitude_multiplier.',
    }),
  ),
}).annotate({
  description: 'A row of altitude points in the elevation grid, ordered from west to east.',
})

export type Row = Schema.Schema.Type<typeof RowSchema>

export const FirstDerivativeElevationGridSchema = Schema.Struct({
  altitudeMultiplier: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A multiplier applied to the altitude fields below to extract the actual altitudes in meters from the elevation grid.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description:
        'Rows of points containing altitude data making up the elevation grid. Each row is the same length. Rows are ordered from north to south. E.g: rows[0] is the north-most row, and rows[n] is the south-most row.',
    }),
  ),
}).annotate({
  description:
    'A packed representation of a 2D grid of uniformly spaced points containing elevation data. Each point within the grid represents the altitude in meters above average sea level at that location within the tile. Elevations provided are (generally) relative to the EGM96 geoid, however some areas will be relative to NAVD88. EGM96 and NAVD88 are off by no more than 2 meters. The grid is oriented north-west to south-east, as illustrated: rows[0].a[0] rows[0].a[m] +-----------------+ | | | N | | ^ | | | | | W <-----> E | | | | | v | | S | | | +-----------------+ rows[n].a[0] rows[n].a[m] Rather than storing the altitudes directly, we store the diffs between them as integers at some requested level of precision to take advantage of integer packing. The actual altitude values a[] can be reconstructed using the scale and each row\'s first_altitude and altitude_diff fields. More details in go/elevation-encoding-options-for-enduro under "Recommended implementation".',
})

export type FirstDerivativeElevationGrid = Schema.Schema.Type<
  typeof FirstDerivativeElevationGridSchema
>

export const SecondDerivativeElevationGridSchema = Schema.Struct({
  altitudeMultiplier: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A multiplier applied to the elements in the encoded data to extract the actual altitudes in meters.',
    }),
  ),
  columnCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of columns included in the encoded elevation data (i.e. the horizontal resolution of the grid).',
    }),
  ),
  encodedData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A stream of elements each representing a point on the tile running across each row from left to right, top to bottom. There will be precisely horizontal_resolution * vertical_resolution elements in the stream. The elements are not the heights, rather the second order derivative of the values one would expect in a stream of height data. Each element is a varint with the following encoding: ------------------------------------------------------------------------| | Head Nibble | ------------------------------------------------------------------------| | Bit 0 | Bit 1 | Bits 2-3 | | Terminator| Sign (1=neg) | Least significant 2 bits of absolute error | ------------------------------------------------------------------------| | Tail Nibble #1 | ------------------------------------------------------------------------| | Bit 0 | Bit 1-3 | | Terminator| Least significant 3 bits of absolute error | ------------------------------------------------------------------------| | ... | Tail Nibble #n | ------------------------------------------------------------------------| | Bit 0 | Bit 1-3 | | Terminator| Least significant 3 bits of absolute error | ------------------------------------------------------------------------|',
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of rows included in the encoded elevation data (i.e. the vertical resolution of the grid).',
    }),
  ),
}).annotate({
  description:
    'A packed representation of a 2D grid of uniformly spaced points containing elevation data. Each point within the grid represents the altitude in meters above average sea level at that location within the tile. Elevations provided are (generally) relative to the EGM96 geoid, however some areas will be relative to NAVD88. EGM96 and NAVD88 are off by no more than 2 meters. The grid is oriented north-west to south-east, as illustrated: rows[0].a[0] rows[0].a[m] +-----------------+ | | | N | | ^ | | | | | W <-----> E | | | | | v | | S | | | +-----------------+ rows[n].a[0] rows[n].a[m] Rather than storing the altitudes directly, we store the diffs of the diffs between them as integers at some requested level of precision to take advantage of integer packing. Note that the data is packed in such a way that is fast to decode in Unity and that further optimizes wire size.',
})

export type SecondDerivativeElevationGrid = Schema.Schema.Type<
  typeof SecondDerivativeElevationGridSchema
>

export const TerrainTileSchema = Schema.Struct({
  coordinates: Schema.optionalKey(
    TileCoordinatesSchema.annotate({
      description: 'The global tile coordinates that uniquely identify this tile.',
    }),
  ),
  firstDerivative: Schema.optionalKey(
    FirstDerivativeElevationGridSchema.annotate({
      description:
        'Terrain elevation data encoded as a FirstDerivativeElevationGrid. cs/symbol:FirstDerivativeElevationGrid.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Resource name of the tile. The tile resource name is prefixed by its collection ID `terrain/` followed by the resource ID, which encodes the tile's global x and y coordinates and zoom level as `@,,z`. For example, `terrain/@1,2,3z`.",
    }),
  ),
  secondDerivative: Schema.optionalKey(
    SecondDerivativeElevationGridSchema.annotate({
      description:
        'Terrain elevation data encoded as a SecondDerivativeElevationGrid. cs/symbol:SecondDerivativeElevationGrid. See go/byte-encoded-terrain for more details.',
    }),
  ),
}).annotate({
  description: 'A tile containing information about the terrain located in the region it covers.',
})

export type TerrainTile = Schema.Schema.Type<typeof TerrainTileSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      altitudePrecisionCentimeters: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'clientInfo.apiClient': Schema.optionalKey(Schema.String),
      'clientInfo.applicationId': Schema.optionalKey(Schema.String),
      'clientInfo.applicationVersion': Schema.optionalKey(Schema.String),
      'clientInfo.deviceModel': Schema.optionalKey(Schema.String),
      'clientInfo.operatingSystem': Schema.optionalKey(Schema.String),
      'clientInfo.platform': Schema.optionalKey(
        Schema.Literals([
          'PLATFORM_UNSPECIFIED',
          'EDITOR',
          'MAC_OS',
          'WINDOWS',
          'LINUX',
          'ANDROID',
          'IOS',
          'WEB_GL',
        ]),
      ),
      'clientInfo.userId': Schema.optionalKey(Schema.String),
      maxElevationResolutionCells: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      minElevationResolutionCells: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      terrainFormats: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['TERRAIN_FORMAT_UNKNOWN', 'FIRST_DERIVATIVE', 'SECOND_DERIVATIVE']),
            ),
          ),
        ),
      ),
      enableModeledVolumes: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      enablePoliticalFeatures: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      enablePrivateRoads: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      enableUnclippedBuildings: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      languageCode: Schema.optionalKey(Schema.String),
      regionCode: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TerrainTileSchema),
})
