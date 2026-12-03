import { t } from 'elysia'

export const FontFormatSchema = t.UnionEnum(['otf', 'ttf', 'ttc'], {
  description:
    'Source font file container format.\n\nThe string serialization (serde and `strum`) is the lowercase file\nextension, so [`FontFormat::VARIANTS`] doubles as the list of recognised\nfont extensions and [`str::parse`] maps an extension back to a variant.',
  default: undefined,
})

export const RenderingSettingsSchema = t.Object(
  {
    max_static_height: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Largest height of a static image in pixels, before the pixel ratio.',
    }),
    max_static_width: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Largest width of a static image in pixels, before the pixel ratio.',
    }),
    pixel_ratios: t.Array(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }), {
      description: 'The `@{n}x` pixel ratios rendered tiles and static images are served at.',
    }),
    tile_size: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Width and height of a rendered XYZ tile in pixels, before the pixel ratio.',
    }),
  },
  { description: 'Limits of the rendered tile and static image endpoints.' },
)

export const StyleKindSchema = t.UnionEnum(['vector', 'raster', 'hybrid'], {
  description: 'What kind of layers a `MapLibre` style draws.',
  default: undefined,
})

export const CatalogSchema = t.Object({
  fonts: t.Record(
    t.String(),
    t.Object(
      {
        end: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Last Unicode codepoint available.',
        }),
        family: t.String({ description: 'Font family name (e.g., "Arial").' }),
        format: t.Optional(t.Union([FontFormatSchema, t.Null()])),
        glyphs: t.Integer({
          format: 'int32',
          minimum: 0,
          maximum: 2147483647,
          description: 'Total number of glyphs in this font.',
        }),
        last_modified_at: t.Optional(
          t.Union([
            t.Date({ description: "Timestamp of the source font file's last modification." }),
            t.Null(),
          ]),
        ),
        start: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'First Unicode codepoint available.',
        }),
        style: t.Optional(
          t.Union([
            t.String({
              description: 'Font style (e.g., "Bold", "Italic").\n\nNone for regular style.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'Font metadata including family, style, glyph count, and Unicode range.' },
    ),
  ),
  settings: t.Object(
    {
      metrics: t.Boolean({ description: 'Whether Prometheus metrics are served at `/_/metrics`.' }),
      ogc_api: t.Boolean({ description: 'Whether the OGC API is served under `/ogc`.' }),
      purge_cache: t.Boolean({
        description: "Whether `DELETE /cache/{source_id}` drops a source's cached tiles.",
      }),
      rendering: t.Union([RenderingSettingsSchema, t.Null()]),
    },
    { description: 'Optional server features, so a client offers only what this server serves.' },
  ),
  sprites: t.Record(
    t.String(),
    t.Object(
      {
        images: t.Array(t.String(), { description: 'Available sprite image names.' }),
        last_modified_at: t.Optional(
          t.Union([
            t.Date({ description: "Timestamp of the spritesheet's last modification." }),
            t.Null(),
          ]),
        ),
        size_in_bytes: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            description: 'Total size of the spritesheet in bytes.',
          }),
        ),
      },
      { description: 'Sprite source metadata.' },
    ),
  ),
  styles: t.Record(
    t.String(),
    t.Object(
      {
        colors: t.Optional(
          t.Union([
            t.Array(t.String(), {
              description: 'Distinct colors referenced by the style, for preview swatches.',
            }),
            t.Null(),
          ]),
        ),
        last_modified_at: t.Optional(
          t.Union([
            t.Date({ description: "Timestamp of the style file's last modification." }),
            t.Null(),
          ]),
        ),
        layer_count: t.Optional(
          t.Union([
            t.Integer({
              format: 'int32',
              minimum: 0,
              maximum: 2147483647,
              description: 'Number of layers declared in the style JSON.',
            }),
            t.Null(),
          ]),
        ),
        path: t.String({ description: 'Path to the style JSON file.' }),
        type: t.Optional(t.Union([StyleKindSchema, t.Null()])),
        version_hash: t.Optional(
          t.Union([
            t.String({ description: 'Hash identifying the current style revision.' }),
            t.Null(),
          ]),
        ),
      },
      { description: 'Style metadata.' },
    ),
  ),
  tiles: t.Record(
    t.String(),
    t.Object(
      {
        attribution: t.Optional(
          t.Union([t.String({ description: 'Attribution text for the data source' }), t.Null()]),
        ),
        content_encoding: t.Optional(
          t.Union([
            t.String({ description: 'Optional content encoding (e.g., "gzip", "deflate")' }),
            t.Null(),
          ]),
        ),
        content_type: t.String({
          description: 'MIME type for the tile data (e.g., "application/x-protobuf", "image/png")',
        }),
        description: t.Optional(
          t.Union([t.String({ description: 'Description of the tile source content' }), t.Null()]),
        ),
        last_modified_at: t.Optional(
          t.Union([
            t.Date({ description: "Timestamp of the underlying source's last modification." }),
            t.Null(),
          ]),
        ),
        layer_count: t.Optional(
          t.Union([
            t.Integer({
              format: 'int32',
              minimum: 0,
              maximum: 2147483647,
              description: 'Number of vector layers declared by this source.',
            }),
            t.Null(),
          ]),
        ),
        name: t.Optional(
          t.Union([t.String({ description: 'Human-readable name for the tile source' }), t.Null()]),
        ),
        tile_grid: t.Optional(
          t.Union([
            t.String({
              description:
                'Tile grid the source is served in, when it is not the default Web Mercator grid',
            }),
            t.Null(),
          ]),
        ),
      },
      {
        description:
          'Metadata for a tile source in the catalog.\n\nContains information needed to properly serve tiles from a source,\nincluding HTTP headers and human-readable metadata.',
      },
    ),
  ),
})

export const SpatialExtentSchema = t.Object(
  {
    bbox: t.Array(t.Array(t.Number({ format: 'double' }))),
    crs: t.String(),
    storageCrsBbox: t.Optional(
      t.Union([
        t.Array(t.Array(t.Number({ format: 'double' })), {
          description: "`bbox` in the CRS of the collection's grid, in its axis order.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      "The bounding box of a collection or the dataset, in longitude and latitude and in the CRS of a collection's grid.",
  },
)

export const ExtentSchema = t.Object(
  { spatial: SpatialExtentSchema },
  { description: "Where a collection's or the dataset's data lies." },
)

export const LinkSchema = t.Object(
  {
    href: t.String(),
    rel: t.String(),
    templated: t.Optional(t.Boolean({ description: 'Whether `href` is a URI template.' })),
    title: t.String(),
    type: t.String(),
  },
  { description: 'A link from one OGC API resource to another.' },
)

export const CollectionSchema = t.Object(
  {
    crs: t.Array(t.String(), {
      description: 'The CRSs the collection is served in, only the CRS of its grid.',
    }),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    extent: ExtentSchema,
    id: t.String(),
    links: t.Array(LinkSchema),
    storageCrs: t.String({ description: "The CRS of the collection's grid." }),
    title: t.String(),
  },
  { description: 'A tile source as an OGC API collection.' },
)

export const CollectionsSchema = t.Object(
  { collections: t.Array(CollectionSchema), links: t.Array(LinkSchema) },
  { description: 'The collections the OGC API serves.' },
)

export const ConformanceSchema = t.Object(
  { conformsTo: t.Array(t.String()) },
  { description: 'The conformance declaration of the OGC API.' },
)

export const DataTypeSchema = t.UnionEnum(['map', 'vector'], {
  description: "What a source's tiles hold, in the terms of OGC API - Tiles.",
  default: undefined,
})

export const FeatureCollectionTagSchema = t.Literal('FeatureCollection', {
  description:
    '`"FeatureCollection"` discriminator for the top-level body. A unit enum so\nany other `type` (a bare `Feature`, `Geometry`, or garbage) fails to\ndeserialize with a clear serde error.',
})

export const FeatureTagSchema = t.Literal('Feature', {
  description: '`"Feature"` discriminator for each member of the collection.',
})

export const LandingPageSchema = t.Object(
  { description: t.String(), extent: ExtentSchema, links: t.Array(LinkSchema), title: t.String() },
  { description: 'The entry point of the OGC API.' },
)

export const LayerSchema = t.Object(
  {
    dataType: DataTypeSchema,
    id: t.String(),
    maxTileMatrix: t.Optional(t.Union([t.String(), t.Null()])),
    minTileMatrix: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'A layer of a vector tileset.' },
)

export const StaticOverlayPropertiesSchema = t.Object(
  {
    'circle-color': t.Optional(
      t.Union([
        t.String({ example: '#285DAA', description: 'CSS color for `Point` geometries.' }),
        t.Null(),
      ]),
    ),
    'circle-opacity': t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    'circle-radius': t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          example: 8,
          description: 'Radius in pixels at the rendered scale.',
        }),
        t.Null(),
      ]),
    ),
    'circle-stroke-color': t.Optional(t.Union([t.String(), t.Null()])),
    'circle-stroke-opacity': t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    'circle-stroke-width': t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    'fill-color': t.Optional(
      t.Union([
        t.String({ example: '#95BEFA', description: 'CSS color for `Polygon` fills.' }),
        t.Null(),
      ]),
    ),
    'fill-opacity': t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    'fill-outline-color': t.Optional(t.Union([t.String(), t.Null()])),
    'line-cap': t.Optional(
      t.Union([
        t.String({ example: 'round', description: 'One of `butt`, `round`, `square`.' }),
        t.Null(),
      ]),
    ),
    'line-color': t.Optional(
      t.Union([
        t.String({
          example: '#285DAA',
          description: 'CSS color for `LineString` geometries (and `Polygon` outlines).',
        }),
        t.Null(),
      ]),
    ),
    'line-join': t.Optional(
      t.Union([
        t.String({ example: 'round', description: 'One of `miter`, `bevel`, `round`.' }),
        t.Null(),
      ]),
    ),
    'line-opacity': t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    'line-width': t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          example: 2,
          description: 'Line width in pixels at the rendered scale.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      "Wire shape of a feature's `properties`, keyed by canonical `MapLibre`\npaint/layout names. Colors arrive as strings and are parsed in [`TryFrom`];\nenums and numbers are validated by serde. Unknown keys (`id`, `name`,\n`title`, …) are ignored.",
  },
)

export const StaticOverlayFeatureSchema = t.Object(
  {
    geometry: t.Optional(t.Unknown()),
    properties: t.Optional(t.Union([StaticOverlayPropertiesSchema, t.Null()])),
    type: FeatureTagSchema,
  },
  {
    description:
      'Wire shape of one `GeoJSON` `Feature`. A `null`/missing geometry is kept as\n`None` and skipped at apply time.',
  },
)

export const StaticStyleOverlaySchema = t.Object(
  {
    features: t.Array(StaticOverlayFeatureSchema, {
      description: 'Features to overlay on the rendered base map, in draw order.',
    }),
    type: FeatureCollectionTagSchema,
  },
  {
    description:
      'Wire shape of the top-level body: a `GeoJSON` `FeatureCollection`. Doubles as\nthe `OpenAPI` request-body schema.',
  },
)

export const StyleDescriptionSchema = t.Object(
  {
    id: t.String(),
    links: t.Array(LinkSchema),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'A style in the list, linking to its stylesheets.' },
)

export const StylesSchema = t.Object(
  { links: t.Array(LinkSchema), styles: t.Array(StyleDescriptionSchema) },
  { description: 'The styles the OGC API serves.' },
)

export const TileMatrixSchema = t.Object(
  {
    cellSize: t.Number({ format: 'double' }),
    id: t.String(),
    matrixHeight: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    matrixWidth: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    pointOfOrigin: t.Array(t.Number({ format: 'double' })),
    scaleDenominator: t.Number({ format: 'double' }),
    tileHeight: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    tileWidth: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  },
  { description: 'One zoom level of a tile matrix set.' },
)

export const TileMatrixLimitsSchema = t.Object(
  {
    maxTileCol: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    maxTileRow: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    minTileCol: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    minTileRow: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    tileMatrix: t.String(),
  },
  { description: 'The tiles of one zoom that hold data.' },
)

export const TileMatrixSetSchema = t.Object(
  {
    crs: t.String(),
    id: t.String(),
    orderedAxes: t.Array(t.String()),
    tileMatrices: t.Array(TileMatrixSchema),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      'A tile matrix set in the JSON encoding of OGC Two Dimensional Tile Matrix Set 2.0.',
  },
)

export const TileMatrixSetItemSchema = t.Object(
  {
    crs: t.String(),
    id: t.String(),
    links: t.Array(LinkSchema),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'One tile matrix set in the list, linking to its definition.' },
)

export const TileMatrixSetsSchema = t.Object(
  { tileMatrixSets: t.Array(TileMatrixSetItemSchema) },
  { description: 'The tile matrix sets the OGC API serves.' },
)

export const TileSetSchema = t.Object(
  {
    crs: t.String(),
    dataType: DataTypeSchema,
    layers: t.Optional(t.Array(LayerSchema)),
    links: t.Array(LinkSchema),
    tileMatrixSetLimits: t.Array(TileMatrixLimitsSchema),
    tileMatrixSetURI: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.String(),
  },
  { description: 'The metadata of a tileset.' },
)

export const TileSetItemSchema = t.Object(
  {
    crs: t.String(),
    dataType: DataTypeSchema,
    links: t.Array(LinkSchema),
    tileMatrixSetURI: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.String(),
  },
  { description: 'A tileset in a list, linking to its metadata.' },
)

export const TileSetsSchema = t.Object(
  { links: t.Array(LinkSchema), tilesets: t.Array(TileSetItemSchema) },
  { description: 'The tilesets of a collection, map or style.' },
)
