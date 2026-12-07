import { Type, type Static } from 'typebox'

export const FontFormatSchema = Type.Union(
  [Type.Literal('otf'), Type.Literal('ttf'), Type.Literal('ttc')],
  {
    ref: 'FontFormat',
    description:
      'Source font file container format.\n\nThe string serialization (serde and `strum`) is the lowercase file\nextension, so [`FontFormat::VARIANTS`] doubles as the list of recognised\nfont extensions and [`str::parse`] maps an extension back to a variant.',
  },
)

export type FontFormat = Static<typeof FontFormatSchema>

export const RenderingSettingsSchema = Type.Object(
  {
    max_static_height: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'Largest height of a static image in pixels, before the pixel ratio.',
    }),
    max_static_width: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'Largest width of a static image in pixels, before the pixel ratio.',
    }),
    pixel_ratios: Type.Array(Type.Integer({ minimum: 0, maximum: 2147483647 }), {
      description: 'The `@{n}x` pixel ratios rendered tiles and static images are served at.',
    }),
    tile_size: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'Width and height of a rendered XYZ tile in pixels, before the pixel ratio.',
    }),
  },
  {
    ref: 'RenderingSettings',
    description: 'Limits of the rendered tile and static image endpoints.',
  },
)

export type RenderingSettings = Static<typeof RenderingSettingsSchema>

export const StyleKindSchema = Type.Union(
  [Type.Literal('vector'), Type.Literal('raster'), Type.Literal('hybrid')],
  { ref: 'StyleKind', description: 'What kind of layers a `MapLibre` style draws.' },
)

export type StyleKind = Static<typeof StyleKindSchema>

export const CatalogSchema = Type.Object(
  {
    fonts: Type.Record(
      Type.String(),
      Type.Object(
        {
          end: Type.Integer({ minimum: 0, description: 'Last Unicode codepoint available.' }),
          family: Type.String({ description: 'Font family name (e.g., "Arial").' }),
          format: Type.Optional(Type.Union([FontFormatSchema, Type.Null()])),
          glyphs: Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description: 'Total number of glyphs in this font.',
          }),
          last_modified_at: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: "Timestamp of the source font file's last modification.",
              }),
              Type.Null(),
            ]),
          ),
          start: Type.Integer({ minimum: 0, description: 'First Unicode codepoint available.' }),
          style: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Font style (e.g., "Bold", "Italic").\n\nNone for regular style.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Font metadata including family, style, glyph count, and Unicode range.' },
      ),
      { propertyNames: Type.String() },
    ),
    settings: Type.Object(
      {
        metrics: Type.Boolean({
          description: 'Whether Prometheus metrics are served at `/_/metrics`.',
        }),
        ogc_api: Type.Boolean({ description: 'Whether the OGC API is served under `/ogc`.' }),
        purge_cache: Type.Boolean({
          description: "Whether `DELETE /cache/{source_id}` drops a source's cached tiles.",
        }),
        rendering: Type.Union([RenderingSettingsSchema, Type.Null()]),
      },
      { description: 'Optional server features, so a client offers only what this server serves.' },
    ),
    sprites: Type.Record(
      Type.String(),
      Type.Object(
        {
          images: Type.Array(Type.String(), { description: 'Available sprite image names.' }),
          last_modified_at: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: "Timestamp of the spritesheet's last modification.",
              }),
              Type.Null(),
            ]),
          ),
          size_in_bytes: Type.Optional(
            Type.Integer({ minimum: 1, description: 'Total size of the spritesheet in bytes.' }),
          ),
        },
        { description: 'Sprite source metadata.' },
      ),
      { propertyNames: Type.String() },
    ),
    styles: Type.Record(
      Type.String(),
      Type.Object(
        {
          colors: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description: 'Distinct colors referenced by the style, for preview swatches.',
              }),
              Type.Null(),
            ]),
          ),
          last_modified_at: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: "Timestamp of the style file's last modification.",
              }),
              Type.Null(),
            ]),
          ),
          layer_count: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Number of layers declared in the style JSON.',
              }),
              Type.Null(),
            ]),
          ),
          path: Type.String({ description: 'Path to the style JSON file.' }),
          type: Type.Optional(Type.Union([StyleKindSchema, Type.Null()])),
          version_hash: Type.Optional(
            Type.Union([
              Type.String({ description: 'Hash identifying the current style revision.' }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Style metadata.' },
      ),
      { propertyNames: Type.String() },
    ),
    tiles: Type.Record(
      Type.String(),
      Type.Object(
        {
          attribution: Type.Optional(
            Type.Union([
              Type.String({ description: 'Attribution text for the data source' }),
              Type.Null(),
            ]),
          ),
          content_encoding: Type.Optional(
            Type.Union([
              Type.String({ description: 'Optional content encoding (e.g., "gzip", "deflate")' }),
              Type.Null(),
            ]),
          ),
          content_type: Type.String({
            description:
              'MIME type for the tile data (e.g., "application/x-protobuf", "image/png")',
          }),
          description: Type.Optional(
            Type.Union([
              Type.String({ description: 'Description of the tile source content' }),
              Type.Null(),
            ]),
          ),
          last_modified_at: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: "Timestamp of the underlying source's last modification.",
              }),
              Type.Null(),
            ]),
          ),
          layer_count: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Number of vector layers declared by this source.',
              }),
              Type.Null(),
            ]),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'Human-readable name for the tile source' }),
              Type.Null(),
            ]),
          ),
          tile_grid: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Tile grid the source is served in, when it is not the default Web Mercator grid',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          description:
            'Metadata for a tile source in the catalog.\n\nContains information needed to properly serve tiles from a source,\nincluding HTTP headers and human-readable metadata.',
        },
      ),
      { propertyNames: Type.String() },
    ),
  },
  { ref: 'Catalog' },
)

export type Catalog = Static<typeof CatalogSchema>

export const SpatialExtentSchema = Type.Object(
  {
    bbox: Type.Array(Type.Array(Type.Number())),
    crs: Type.String(),
    storageCrsBbox: Type.Optional(
      Type.Union([
        Type.Array(Type.Array(Type.Number()), {
          description: "`bbox` in the CRS of the collection's grid, in its axis order.",
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SpatialExtent',
    description:
      "The bounding box of a collection or the dataset, in longitude and latitude and in the CRS of a collection's grid.",
  },
)

export type SpatialExtent = Static<typeof SpatialExtentSchema>

export const ExtentSchema = Type.Object(
  { spatial: SpatialExtentSchema },
  { ref: 'Extent', description: "Where a collection's or the dataset's data lies." },
)

export type Extent = Static<typeof ExtentSchema>

export const LinkSchema = Type.Object(
  {
    href: Type.String(),
    rel: Type.String(),
    templated: Type.Optional(Type.Boolean({ description: 'Whether `href` is a URI template.' })),
    title: Type.String(),
    type: Type.String(),
  },
  { ref: 'Link', description: 'A link from one OGC API resource to another.' },
)

export type Link = Static<typeof LinkSchema>

export const CollectionSchema = Type.Object(
  {
    crs: Type.Array(Type.String(), {
      description: 'The CRSs the collection is served in, only the CRS of its grid.',
    }),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extent: ExtentSchema,
    id: Type.String(),
    links: Type.Array(LinkSchema),
    storageCrs: Type.String({ description: "The CRS of the collection's grid." }),
    title: Type.String(),
  },
  { ref: 'Collection', description: 'A tile source as an OGC API collection.' },
)

export type Collection = Static<typeof CollectionSchema>

export const CollectionsSchema = Type.Object(
  { collections: Type.Array(CollectionSchema), links: Type.Array(LinkSchema) },
  { ref: 'Collections', description: 'The collections the OGC API serves.' },
)

export type Collections = Static<typeof CollectionsSchema>

export const ConformanceSchema = Type.Object(
  { conformsTo: Type.Array(Type.String()) },
  { ref: 'Conformance', description: 'The conformance declaration of the OGC API.' },
)

export type Conformance = Static<typeof ConformanceSchema>

export const DataTypeSchema = Type.Union([Type.Literal('map'), Type.Literal('vector')], {
  ref: 'DataType',
  description: "What a source's tiles hold, in the terms of OGC API - Tiles.",
})

export type DataType = Static<typeof DataTypeSchema>

export const FeatureCollectionTagSchema = Type.Literal('FeatureCollection', {
  ref: 'FeatureCollectionTag',
  description:
    '`"FeatureCollection"` discriminator for the top-level body. A unit enum so\nany other `type` (a bare `Feature`, `Geometry`, or garbage) fails to\ndeserialize with a clear serde error.',
})

export type FeatureCollectionTag = Static<typeof FeatureCollectionTagSchema>

export const FeatureTagSchema = Type.Literal('Feature', {
  ref: 'FeatureTag',
  description: '`"Feature"` discriminator for each member of the collection.',
})

export type FeatureTag = Static<typeof FeatureTagSchema>

export const LandingPageSchema = Type.Object(
  {
    description: Type.String(),
    extent: ExtentSchema,
    links: Type.Array(LinkSchema),
    title: Type.String(),
  },
  { ref: 'LandingPage', description: 'The entry point of the OGC API.' },
)

export type LandingPage = Static<typeof LandingPageSchema>

export const LayerSchema = Type.Object(
  {
    dataType: DataTypeSchema,
    id: Type.String(),
    maxTileMatrix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minTileMatrix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Layer', description: 'A layer of a vector tileset.' },
)

export type Layer = Static<typeof LayerSchema>

export const StaticOverlayPropertiesSchema = Type.Object(
  {
    'circle-color': Type.Optional(
      Type.Union([
        Type.String({ description: 'CSS color for `Point` geometries.', examples: ['#285DAA'] }),
        Type.Null(),
      ]),
    ),
    'circle-opacity': Type.Optional(
      Type.Union([
        Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Type.Null(),
      ]),
    ),
    'circle-radius': Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
          description: 'Radius in pixels at the rendered scale.',
          examples: [8],
        }),
        Type.Null(),
      ]),
    ),
    'circle-stroke-color': Type.Optional(Type.Union([Type.String(), Type.Null()])),
    'circle-stroke-opacity': Type.Optional(
      Type.Union([
        Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Type.Null(),
      ]),
    ),
    'circle-stroke-width': Type.Optional(
      Type.Union([
        Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Type.Null(),
      ]),
    ),
    'fill-color': Type.Optional(
      Type.Union([
        Type.String({ description: 'CSS color for `Polygon` fills.', examples: ['#95BEFA'] }),
        Type.Null(),
      ]),
    ),
    'fill-opacity': Type.Optional(
      Type.Union([
        Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Type.Null(),
      ]),
    ),
    'fill-outline-color': Type.Optional(Type.Union([Type.String(), Type.Null()])),
    'line-cap': Type.Optional(
      Type.Union([
        Type.String({ description: 'One of `butt`, `round`, `square`.', examples: ['round'] }),
        Type.Null(),
      ]),
    ),
    'line-color': Type.Optional(
      Type.Union([
        Type.String({
          description: 'CSS color for `LineString` geometries (and `Polygon` outlines).',
          examples: ['#285DAA'],
        }),
        Type.Null(),
      ]),
    ),
    'line-join': Type.Optional(
      Type.Union([
        Type.String({ description: 'One of `miter`, `bevel`, `round`.', examples: ['round'] }),
        Type.Null(),
      ]),
    ),
    'line-opacity': Type.Optional(
      Type.Union([
        Type.Number({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Type.Null(),
      ]),
    ),
    'line-width': Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
          description: 'Line width in pixels at the rendered scale.',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'StaticOverlayProperties',
    description:
      "Wire shape of a feature's `properties`, keyed by canonical `MapLibre`\npaint/layout names. Colors arrive as strings and are parsed in [`TryFrom`];\nenums and numbers are validated by serde. Unknown keys (`id`, `name`,\n`title`, …) are ignored.",
  },
)

export type StaticOverlayProperties = Static<typeof StaticOverlayPropertiesSchema>

export const StaticOverlayFeatureSchema = Type.Object(
  {
    geometry: Type.Optional(
      Type.Any({
        description:
          '`GeoJSON` geometry. `Point`/`MultiPoint` -> circle layer;\n`LineString`/`MultiLineString` -> line layer;\n`Polygon`/`MultiPolygon` -> fill (and optionally outline-line) layer.\n`GeometryCollection` and `null` are silently skipped.',
      }),
    ),
    properties: Type.Optional(Type.Union([StaticOverlayPropertiesSchema, Type.Null()])),
    type: FeatureTagSchema,
  },
  {
    ref: 'StaticOverlayFeature',
    description:
      'Wire shape of one `GeoJSON` `Feature`. A `null`/missing geometry is kept as\n`None` and skipped at apply time.',
  },
)

export type StaticOverlayFeature = Static<typeof StaticOverlayFeatureSchema>

export const StaticStyleOverlaySchema = Type.Object(
  {
    features: Type.Array(StaticOverlayFeatureSchema, {
      description: 'Features to overlay on the rendered base map, in draw order.',
    }),
    type: FeatureCollectionTagSchema,
  },
  {
    ref: 'StaticStyleOverlay',
    description:
      'Wire shape of the top-level body: a `GeoJSON` `FeatureCollection`. Doubles as\nthe `OpenAPI` request-body schema.',
  },
)

export type StaticStyleOverlay = Static<typeof StaticStyleOverlaySchema>

export const StyleDescriptionSchema = Type.Object(
  {
    id: Type.String(),
    links: Type.Array(LinkSchema),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StyleDescription', description: 'A style in the list, linking to its stylesheets.' },
)

export type StyleDescription = Static<typeof StyleDescriptionSchema>

export const StylesSchema = Type.Object(
  { links: Type.Array(LinkSchema), styles: Type.Array(StyleDescriptionSchema) },
  { ref: 'Styles', description: 'The styles the OGC API serves.' },
)

export type Styles = Static<typeof StylesSchema>

export const TileMatrixSchema = Type.Object(
  {
    cellSize: Type.Number(),
    id: Type.String(),
    matrixHeight: Type.Integer({ minimum: 0 }),
    matrixWidth: Type.Integer({ minimum: 0 }),
    pointOfOrigin: Type.Array(Type.Number()),
    scaleDenominator: Type.Number(),
    tileHeight: Type.Integer({ minimum: 0, maximum: 2147483647 }),
    tileWidth: Type.Integer({ minimum: 0, maximum: 2147483647 }),
  },
  { ref: 'TileMatrix', description: 'One zoom level of a tile matrix set.' },
)

export type TileMatrix = Static<typeof TileMatrixSchema>

export const TileMatrixLimitsSchema = Type.Object(
  {
    maxTileCol: Type.Integer({ minimum: 0, maximum: 2147483647 }),
    maxTileRow: Type.Integer({ minimum: 0, maximum: 2147483647 }),
    minTileCol: Type.Integer({ minimum: 0, maximum: 2147483647 }),
    minTileRow: Type.Integer({ minimum: 0, maximum: 2147483647 }),
    tileMatrix: Type.String(),
  },
  { ref: 'TileMatrixLimits', description: 'The tiles of one zoom that hold data.' },
)

export type TileMatrixLimits = Static<typeof TileMatrixLimitsSchema>

export const TileMatrixSetSchema = Type.Object(
  {
    crs: Type.String(),
    id: Type.String(),
    orderedAxes: Type.Array(Type.String()),
    tileMatrices: Type.Array(TileMatrixSchema),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'TileMatrixSet',
    description:
      'A tile matrix set in the JSON encoding of OGC Two Dimensional Tile Matrix Set 2.0.',
  },
)

export type TileMatrixSet = Static<typeof TileMatrixSetSchema>

export const TileMatrixSetItemSchema = Type.Object(
  {
    crs: Type.String(),
    id: Type.String(),
    links: Type.Array(LinkSchema),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'TileMatrixSetItem',
    description: 'One tile matrix set in the list, linking to its definition.',
  },
)

export type TileMatrixSetItem = Static<typeof TileMatrixSetItemSchema>

export const TileMatrixSetsSchema = Type.Object(
  { tileMatrixSets: Type.Array(TileMatrixSetItemSchema) },
  { ref: 'TileMatrixSets', description: 'The tile matrix sets the OGC API serves.' },
)

export type TileMatrixSets = Static<typeof TileMatrixSetsSchema>

export const TileSetSchema = Type.Object(
  {
    crs: Type.String(),
    dataType: DataTypeSchema,
    layers: Type.Optional(Type.Array(LayerSchema)),
    links: Type.Array(LinkSchema),
    tileMatrixSetLimits: Type.Array(TileMatrixLimitsSchema),
    tileMatrixSetURI: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.String(),
  },
  { ref: 'TileSet', description: 'The metadata of a tileset.' },
)

export type TileSet = Static<typeof TileSetSchema>

export const TileSetItemSchema = Type.Object(
  {
    crs: Type.String(),
    dataType: DataTypeSchema,
    links: Type.Array(LinkSchema),
    tileMatrixSetURI: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.String(),
  },
  { ref: 'TileSetItem', description: 'A tileset in a list, linking to its metadata.' },
)

export type TileSetItem = Static<typeof TileSetItemSchema>

export const TileSetsSchema = Type.Object(
  { links: Type.Array(LinkSchema), tilesets: Type.Array(TileSetItemSchema) },
  { ref: 'TileSets', description: 'The tilesets of a collection, map or style.' },
)

export type TileSets = Static<typeof TileSetsSchema>
