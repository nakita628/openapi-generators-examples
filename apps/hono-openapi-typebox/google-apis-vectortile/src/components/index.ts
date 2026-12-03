import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const BasemapZOrderSchema = Type.Object(
  {
    zGrade: Type.Optional(
      Type.Integer({
        description:
          'The second most significant component of the ordering of a component to be rendered onto the basemap.',
      }),
    ),
    zPlane: Type.Optional(
      Type.Integer({
        description:
          'The most significant component of the ordering of a component to be rendered onto the basemap.',
      }),
    ),
    zWithinGrade: Type.Optional(
      Type.Integer({
        description:
          'The least significant component of the ordering of a component to be rendered onto the basemap.',
      }),
    ),
  },
  {
    ref: 'BasemapZOrder',
    description:
      'Metadata necessary to determine the ordering of a particular basemap element relative to others. To render the basemap correctly, sort by z-plane, then z-grade, then z-within-grade.',
  },
)

export type BasemapZOrder = Static<typeof BasemapZOrderSchema>

export const Vertex2DListSchema = Type.Object(
  {
    xOffsets: Type.Optional(
      Type.Array(Type.Integer(), { description: 'List of x-offsets in local tile coordinates.' }),
    ),
    yOffsets: Type.Optional(
      Type.Array(Type.Integer(), { description: 'List of y-offsets in local tile coordinates.' }),
    ),
  },
  {
    ref: 'Vertex2DList',
    description:
      '2D vertex list used for lines and areas. Each entry represents an offset from the previous one in local tile coordinates. The first entry is offset from (0, 0). For example, the list of vertices [(1,1), (2, 2), (1, 2)] would be encoded in vertex offsets as [(1, 1), (1, 1), (-1, 0)].',
  },
)

export type Vertex2DList = Static<typeof Vertex2DListSchema>

export const AreaSchema = Type.Object(
  {
    basemapZOrder: Type.Optional(BasemapZOrderSchema),
    hasExternalEdges: Type.Optional(
      Type.Boolean({
        description:
          'True if the polygon is not entirely internal to the feature that it belongs to: that is, some of the edges are bordering another feature.',
      }),
    ),
    internalEdges: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'When has_external_edges is true, the polygon has some edges that border another feature. This field indicates the internal edges that do not border another feature. Each value is an index into the vertices array, and denotes the start vertex of the internal edge (the next vertex in the boundary loop is the end of the edge). If the selected vertex is the last vertex in the boundary loop, then the edge between that vertex and the starting vertex of the loop is internal. This field may be used for styling. For example, building parapets could be placed only on the external edges of a building polygon, or water could be lighter colored near the external edges of a body of water. If has_external_edges is false, all edges are internal and this field will be empty.',
      }),
    ),
    loopBreaks: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Identifies the boundary loops of the polygon. Only set for INDEXED_TRIANGLE polygons. Each value is an index into the vertices array indicating the beginning of a loop. For instance, values of [2, 5] would indicate loop_data contained 3 loops with indices 0-1, 2-4, and 5-end. This may be used in conjunction with the internal_edges field for styling polygon boundaries. Note that an edge may be on a polygon boundary but still internal to the feature. For example, a feature split across multiple tiles will have an internal polygon boundary edge along the edge of the tile.',
      }),
    ),
    triangleIndices: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'When the polygon encoding is of type INDEXED_TRIANGLES, this contains the indices of the triangle vertices in the vertex_offsets field. There are 3 vertex indices per triangle.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRIANGLE_FAN'),
          Type.Literal('INDEXED_TRIANGLES'),
          Type.Literal('TRIANGLE_STRIP'),
        ],
        { description: 'The polygon encoding type used for this area.' },
      ),
    ),
    vertexOffsets: Type.Optional(Vertex2DListSchema),
    zOrder: Type.Optional(
      Type.Integer({
        description:
          'The z-ordering of this area. Areas with a lower z-order should be rendered beneath areas with a higher z-order. This z-ordering does not imply anything about the altitude of the line relative to the ground, but it can be used to prevent z-fighting during rendering on the client. This z-ordering can only be used to compare areas, and cannot be compared with the z_order field in the Line message. The z-order may be negative or zero. Prefer Area.basemap_z_order.',
      }),
    ),
  },
  {
    ref: 'Area',
    description:
      'Represents an area. Used to represent regions such as water, parks, etc. Next ID: 10',
  },
)

export type Area = Static<typeof AreaSchema>

export const ExtrudedAreaSchema = Type.Object(
  {
    area: Type.Optional(AreaSchema),
    maxZ: Type.Optional(
      Type.Integer({
        description: 'The z-value in local tile coordinates where the extruded area ends.',
      }),
    ),
    minZ: Type.Optional(
      Type.Integer({
        description:
          'The z-value in local tile coordinates where the extruded area begins. This is non-zero for extruded areas that begin off the ground. For example, a building with a skybridge may have an extruded area component with a non-zero min_z.',
      }),
    ),
  },
  {
    ref: 'ExtrudedArea',
    description:
      'Represents a height-extruded area: a 3D prism with a constant X-Y plane cross section. Used to represent extruded buildings. A single building may consist of several extruded areas. The min_z and max_z fields are scaled to the size of the tile. An extruded area with a max_z value of 4096 has the same height as the width of the tile that it is on.',
  },
)

export type ExtrudedArea = Static<typeof ExtrudedAreaSchema>

export const LineSchema = Type.Object(
  {
    basemapZOrder: Type.Optional(BasemapZOrderSchema),
    vertexOffsets: Type.Optional(Vertex2DListSchema),
    zOrder: Type.Optional(
      Type.Integer({
        description:
          'The z-order of the line. Lines with a lower z-order should be rendered beneath lines with a higher z-order. This z-ordering does not imply anything about the altitude of the area relative to the ground, but it can be used to prevent z-fighting during rendering on the client. In general, larger and more important road features will have a higher z-order line associated with them. This z-ordering can only be used to compare lines, and cannot be compared with the z_order field in the Area message. The z-order may be negative or zero. Prefer Line.basemap_z_order.',
      }),
    ),
  },
  {
    ref: 'Line',
    description:
      'Represents a 2D polyline. Used to represent segments such as roads, train tracks, etc.',
  },
)

export type Line = Static<typeof LineSchema>

export const TriangleStripSchema = Type.Object(
  {
    vertexIndices: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Index into the vertex_offset array representing the next vertex in the triangle strip.',
      }),
    ),
  },
  {
    ref: 'TriangleStrip',
    description:
      'Represents a strip of triangles. Each triangle uses the last edge of the previous one. The following diagram shows an example of a triangle strip, with each vertex labeled with its index in the vertex_index array. (1)-----(3) / \\ / \\ / \\ / \\ / \\ / \\ (0)-----(2)-----(4) Vertices may be in either clockwise or counter-clockwise order.',
  },
)

export type TriangleStrip = Static<typeof TriangleStripSchema>

export const Vertex3DListSchema = Type.Object(
  {
    xOffsets: Type.Optional(
      Type.Array(Type.Integer(), { description: 'List of x-offsets in local tile coordinates.' }),
    ),
    yOffsets: Type.Optional(
      Type.Array(Type.Integer(), { description: 'List of y-offsets in local tile coordinates.' }),
    ),
    zOffsets: Type.Optional(
      Type.Array(Type.Integer(), { description: 'List of z-offsets in local tile coordinates.' }),
    ),
  },
  {
    ref: 'Vertex3DList',
    description:
      '3D vertex list used for modeled volumes. Each entry represents an offset from the previous one in local tile coordinates. The first coordinate is offset from (0, 0, 0).',
  },
)

export type Vertex3DList = Static<typeof Vertex3DListSchema>

export const ModeledVolumeSchema = Type.Object(
  {
    strips: Type.Optional(
      Type.Array(TriangleStripSchema, { description: 'The triangle strips present in this mesh.' }),
    ),
    vertexOffsets: Type.Optional(Vertex3DListSchema),
  },
  {
    ref: 'ModeledVolume',
    description: 'Represents a modeled volume in 3D space. Used to represent 3D buildings.',
  },
)

export type ModeledVolume = Static<typeof ModeledVolumeSchema>

export const GeometrySchema = Type.Object(
  {
    areas: Type.Optional(
      Type.Array(AreaSchema, { description: 'The areas present in this geometry.' }),
    ),
    extrudedAreas: Type.Optional(
      Type.Array(ExtrudedAreaSchema, {
        description:
          'The extruded areas present in this geometry. Not populated if modeled_volumes are included in this geometry unless always_include_building_footprints is set in GetFeatureTileRequest, in which case the client should decide which (extruded areas or modeled volumes) should be used (they should not be rendered together).',
      }),
    ),
    lines: Type.Optional(
      Type.Array(LineSchema, { description: 'The lines present in this geometry.' }),
    ),
    modeledVolumes: Type.Optional(
      Type.Array(ModeledVolumeSchema, {
        description:
          'The modeled volumes present in this geometry. Not populated unless enable_modeled_volumes has been set in GetFeatureTileRequest.',
      }),
    ),
  },
  {
    ref: 'Geometry',
    description:
      'Represents the geometry of a feature, that is, the shape that it has on the map. The local tile coordinate system has the origin at the north-west (upper-left) corner of the tile, and is scaled to 4096 units across each edge. The height (Z) axis has the same scale factor: an extruded area with a max_z value of 4096 has the same height as the width of the tile that it is on. There is no clipping boundary, so it is possible that some coordinates will lie outside the tile boundaries.',
  },
)

export type Geometry = Static<typeof GeometrySchema>

export const RelationSchema = Type.Object(
  {
    relatedFeatureIndex: Type.Optional(
      Type.Integer({
        description:
          'Zero-based index to look up the related feature from the list of features in the tile.',
      }),
    ),
    relationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATION_TYPE_UNSPECIFIED'),
          Type.Literal('OCCUPIES'),
          Type.Literal('PRIMARILY_OCCUPIED_BY'),
        ],
        { description: 'Relation type between the origin feature to the related feature.' },
      ),
    ),
  },
  {
    ref: 'Relation',
    description:
      'Represents a relation to another feature in the tile. For example, a building might be occupied by a given POI. The related feature can be retrieved using the related feature index.',
  },
)

export type Relation = Static<typeof RelationSchema>

export const RoadInfoSchema = Type.Object(
  {
    isPrivate: Type.Optional(
      Type.Boolean({
        description:
          'Road has signage discouraging or prohibiting use by the general public. E.g., roads with signs that say "Private", or "No trespassing."',
      }),
    ),
  },
  { ref: 'RoadInfo', description: 'Extra metadata relating to roads.' },
)

export type RoadInfo = Static<typeof RoadInfoSchema>

export const SegmentInfoSchema = Type.Object(
  { roadInfo: Type.Optional(RoadInfoSchema) },
  { ref: 'SegmentInfo', description: 'Extra metadata relating to segments.' },
)

export type SegmentInfo = Static<typeof SegmentInfoSchema>

export const FeatureSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'The localized name of this feature. Currently only returned for roads.',
      }),
    ),
    geometry: Type.Optional(GeometrySchema),
    placeId: Type.Optional(
      Type.String({
        description: 'Place ID of this feature, suitable for use in Places API details requests.',
      }),
    ),
    relations: Type.Optional(
      Type.Array(RelationSchema, { description: 'Relations to other features.' }),
    ),
    segmentInfo: Type.Optional(SegmentInfoSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEATURE_TYPE_UNSPECIFIED'),
          Type.Literal('STRUCTURE'),
          Type.Literal('BAR'),
          Type.Literal('BANK'),
          Type.Literal('LODGING'),
          Type.Literal('CAFE'),
          Type.Literal('RESTAURANT'),
          Type.Literal('EVENT_VENUE'),
          Type.Literal('TOURIST_DESTINATION'),
          Type.Literal('SHOPPING'),
          Type.Literal('SCHOOL'),
          Type.Literal('SEGMENT'),
          Type.Literal('ROAD'),
          Type.Literal('LOCAL_ROAD'),
          Type.Literal('ARTERIAL_ROAD'),
          Type.Literal('HIGHWAY'),
          Type.Literal('CONTROLLED_ACCESS_HIGHWAY'),
          Type.Literal('FOOTPATH'),
          Type.Literal('RAIL'),
          Type.Literal('FERRY'),
          Type.Literal('REGION'),
          Type.Literal('PARK'),
          Type.Literal('BEACH'),
          Type.Literal('FOREST'),
          Type.Literal('POLITICAL'),
          Type.Literal('ADMINISTRATIVE_AREA1'),
          Type.Literal('LOCALITY'),
          Type.Literal('SUBLOCALITY'),
          Type.Literal('WATER'),
        ],
        { description: 'The type of this feature.' },
      ),
    ),
  },
  { ref: 'Feature', description: 'A feature representing a single geographic entity.' },
)

export type Feature = Static<typeof FeatureSchema>

export const TileCoordinatesSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer({ description: 'Required. The x coordinate.' })),
    y: Type.Optional(Type.Integer({ description: 'Required. The y coordinate.' })),
    zoom: Type.Optional(Type.Integer({ description: 'Required. The Google Maps API zoom level.' })),
  },
  {
    ref: 'TileCoordinates',
    description:
      'Global tile coordinates. Global tile coordinates reference a specific tile on the map at a specific zoom level. The origin of this coordinate system is always at the northwest corner of the map, with x values increasing from west to east and y values increasing from north to south. Tiles are indexed using x, y coordinates from that origin. The zoom level containing the entire world in a tile is 0, and it increases as you zoom in. Zoom level n + 1 will contain 4 times as many tiles as zoom level n. The zoom level controls the level of detail of the data that is returned. In particular, this affects the set of feature types returned, their density, and geometry simplification. The exact tile contents may change over time, but care will be taken to keep supporting the most important use cases. For example, zoom level 15 shows roads for orientation and planning in the local neighborhood and zoom level 17 shows buildings to give users on foot a sense of situational awareness.',
  },
)

export type TileCoordinates = Static<typeof TileCoordinatesSchema>

export const ProviderInfoSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Attribution string for this provider. This string is not localized.',
      }),
    ),
  },
  {
    ref: 'ProviderInfo',
    description:
      'Information about the data providers that should be included in the attribution string shown by the client.',
  },
)

export type ProviderInfo = Static<typeof ProviderInfoSchema>

export const FeatureTileSchema = Type.Object(
  {
    coordinates: Type.Optional(TileCoordinatesSchema),
    features: Type.Optional(
      Type.Array(FeatureSchema, { description: 'Features present on this map tile.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Resource name of the tile. The tile resource name is prefixed by its collection ID `tiles/` followed by the resource ID, which encodes the tile's global x and y coordinates and zoom level as `@,,z`. For example, `tiles/@1,2,3z`.",
      }),
    ),
    providers: Type.Optional(
      Type.Array(ProviderInfoSchema, {
        description: 'Data providers for the data contained in this tile.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('STATUS_OK'), Type.Literal('STATUS_OK_DATA_UNCHANGED')], {
        description: 'Tile response status code to support tile caching.',
      }),
    ),
    versionId: Type.Optional(
      Type.String({
        description:
          'An opaque value, usually less than 30 characters, that contains version info about this tile and the data that was used to generate it. The client should store this value in its tile cache and pass it back to the API in the client_tile_version_id field of subsequent tile requests in order to enable the API to detect when the new tile would be the same as the one the client already has in its cache. Also see STATUS_OK_DATA_UNCHANGED.',
      }),
    ),
  },
  {
    ref: 'FeatureTile',
    description:
      'A tile containing information about the map features located in the region it covers.',
  },
)

export type FeatureTile = Static<typeof FeatureTileSchema>

export const RowSchema = Type.Object(
  {
    altitudeDiffs: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The difference between each successive pair of altitudes, from west to east. The first, westmost point, is just the altitude rather than a diff. The units are specified by the altitude_multiplier parameter above; the value in meters is given by altitude_multiplier * altitude_diffs[n]. The altitude row (in metres above sea level) can be reconstructed with: a[0] = altitude_diffs[0] * altitude_multiplier when n > 0, a[n] = a[n-1] + altitude_diffs[n-1] * altitude_multiplier.',
      }),
    ),
  },
  {
    ref: 'Row',
    description: 'A row of altitude points in the elevation grid, ordered from west to east.',
  },
)

export type Row = Static<typeof RowSchema>

export const FirstDerivativeElevationGridSchema = Type.Object(
  {
    altitudeMultiplier: Type.Optional(
      Type.Number({
        description:
          'A multiplier applied to the altitude fields below to extract the actual altitudes in meters from the elevation grid.',
      }),
    ),
    rows: Type.Optional(
      Type.Array(RowSchema, {
        description:
          'Rows of points containing altitude data making up the elevation grid. Each row is the same length. Rows are ordered from north to south. E.g: rows[0] is the north-most row, and rows[n] is the south-most row.',
      }),
    ),
  },
  {
    ref: 'FirstDerivativeElevationGrid',
    description:
      'A packed representation of a 2D grid of uniformly spaced points containing elevation data. Each point within the grid represents the altitude in meters above average sea level at that location within the tile. Elevations provided are (generally) relative to the EGM96 geoid, however some areas will be relative to NAVD88. EGM96 and NAVD88 are off by no more than 2 meters. The grid is oriented north-west to south-east, as illustrated: rows[0].a[0] rows[0].a[m] +-----------------+ | | | N | | ^ | | | | | W <-----> E | | | | | v | | S | | | +-----------------+ rows[n].a[0] rows[n].a[m] Rather than storing the altitudes directly, we store the diffs between them as integers at some requested level of precision to take advantage of integer packing. The actual altitude values a[] can be reconstructed using the scale and each row\'s first_altitude and altitude_diff fields. More details in go/elevation-encoding-options-for-enduro under "Recommended implementation".',
  },
)

export type FirstDerivativeElevationGrid = Static<typeof FirstDerivativeElevationGridSchema>

export const SecondDerivativeElevationGridSchema = Type.Object(
  {
    altitudeMultiplier: Type.Optional(
      Type.Number({
        description:
          'A multiplier applied to the elements in the encoded data to extract the actual altitudes in meters.',
      }),
    ),
    columnCount: Type.Optional(
      Type.Integer({
        description:
          'The number of columns included in the encoded elevation data (i.e. the horizontal resolution of the grid).',
      }),
    ),
    encodedData: Type.Optional(
      Type.String({
        description:
          'A stream of elements each representing a point on the tile running across each row from left to right, top to bottom. There will be precisely horizontal_resolution * vertical_resolution elements in the stream. The elements are not the heights, rather the second order derivative of the values one would expect in a stream of height data. Each element is a varint with the following encoding: ------------------------------------------------------------------------| | Head Nibble | ------------------------------------------------------------------------| | Bit 0 | Bit 1 | Bits 2-3 | | Terminator| Sign (1=neg) | Least significant 2 bits of absolute error | ------------------------------------------------------------------------| | Tail Nibble #1 | ------------------------------------------------------------------------| | Bit 0 | Bit 1-3 | | Terminator| Least significant 3 bits of absolute error | ------------------------------------------------------------------------| | ... | Tail Nibble #n | ------------------------------------------------------------------------| | Bit 0 | Bit 1-3 | | Terminator| Least significant 3 bits of absolute error | ------------------------------------------------------------------------|',
      }),
    ),
    rowCount: Type.Optional(
      Type.Integer({
        description:
          'The number of rows included in the encoded elevation data (i.e. the vertical resolution of the grid).',
      }),
    ),
  },
  {
    ref: 'SecondDerivativeElevationGrid',
    description:
      'A packed representation of a 2D grid of uniformly spaced points containing elevation data. Each point within the grid represents the altitude in meters above average sea level at that location within the tile. Elevations provided are (generally) relative to the EGM96 geoid, however some areas will be relative to NAVD88. EGM96 and NAVD88 are off by no more than 2 meters. The grid is oriented north-west to south-east, as illustrated: rows[0].a[0] rows[0].a[m] +-----------------+ | | | N | | ^ | | | | | W <-----> E | | | | | v | | S | | | +-----------------+ rows[n].a[0] rows[n].a[m] Rather than storing the altitudes directly, we store the diffs of the diffs between them as integers at some requested level of precision to take advantage of integer packing. Note that the data is packed in such a way that is fast to decode in Unity and that further optimizes wire size.',
  },
)

export type SecondDerivativeElevationGrid = Static<typeof SecondDerivativeElevationGridSchema>

export const TerrainTileSchema = Type.Object(
  {
    coordinates: Type.Optional(TileCoordinatesSchema),
    firstDerivative: Type.Optional(FirstDerivativeElevationGridSchema),
    name: Type.Optional(
      Type.String({
        description:
          "Resource name of the tile. The tile resource name is prefixed by its collection ID `terrain/` followed by the resource ID, which encodes the tile's global x and y coordinates and zoom level as `@,,z`. For example, `terrain/@1,2,3z`.",
      }),
    ),
    secondDerivative: Type.Optional(SecondDerivativeElevationGridSchema),
  },
  {
    ref: 'TerrainTile',
    description: 'A tile containing information about the terrain located in the region it covers.',
  },
)

export type TerrainTile = Static<typeof TerrainTileSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
