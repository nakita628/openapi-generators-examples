import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FontFormatSchema = v.pipe(
  v.picklist(['otf', 'ttf', 'ttc']),
  v.description(
    'Source font file container format.\n\nThe string serialization (serde and `strum`) is the lowercase file\nextension, so [`FontFormat::VARIANTS`] doubles as the list of recognised\nfont extensions and [`str::parse`] maps an extension back to a variant.',
  ),
)

export type FontFormat = v.InferOutput<typeof FontFormatSchema>

export const RenderingSettingsSchema = v.pipe(
  v.object({
    max_static_height: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('Largest height of a static image in pixels, before the pixel ratio.'),
    ),
    max_static_width: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('Largest width of a static image in pixels, before the pixel ratio.'),
    ),
    pixel_ratios: v.pipe(
      v.array(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      ),
      v.description('The `@{n}x` pixel ratios rendered tiles and static images are served at.'),
    ),
    tile_size: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('Width and height of a rendered XYZ tile in pixels, before the pixel ratio.'),
    ),
  }),
  v.description('Limits of the rendered tile and static image endpoints.'),
)

export type RenderingSettings = v.InferOutput<typeof RenderingSettingsSchema>

export const StyleKindSchema = v.pipe(
  v.picklist(['vector', 'raster', 'hybrid']),
  v.description('What kind of layers a `MapLibre` style draws.'),
)

export type StyleKind = v.InferOutput<typeof StyleKindSchema>

export const CatalogSchema = v.object({
  fonts: v.record(
    v.string(),
    v.pipe(
      v.object({
        end: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Last Unicode codepoint available.'),
        ),
        family: v.pipe(v.string(), v.description('Font family name (e.g., "Arial").')),
        format: v.optional(
          v.union([
            v.pipe(FontFormatSchema, v.description('Source font file container format.')),
            v.null(),
          ]),
        ),
        glyphs: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          v.description('Total number of glyphs in this font.'),
        ),
        last_modified_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description("Timestamp of the source font file's last modification."),
          ),
        ),
        start: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('First Unicode codepoint available.'),
        ),
        style: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Font style (e.g., "Bold", "Italic").\n\nNone for regular style.'),
          ),
        ),
      }),
      v.description('Font metadata including family, style, glyph count, and Unicode range.'),
    ),
  ),
  settings: v.pipe(
    v.object({
      metrics: v.pipe(
        v.boolean(),
        v.description('Whether Prometheus metrics are served at `/_/metrics`.'),
      ),
      ogc_api: v.pipe(v.boolean(), v.description('Whether the OGC API is served under `/ogc`.')),
      purge_cache: v.pipe(
        v.boolean(),
        v.description("Whether `DELETE /cache/{source_id}` drops a source's cached tiles."),
      ),
      rendering: v.union([
        v.pipe(
          RenderingSettingsSchema,
          v.description(
            'Limits of the rendered tile and static image endpoints, or `null` when this server does not render.',
          ),
        ),
        v.null(),
      ]),
    }),
    v.description('Optional server features, so a client offers only what this server serves.'),
  ),
  sprites: v.record(
    v.string(),
    v.pipe(
      v.object({
        images: v.pipe(v.array(v.string()), v.description('Available sprite image names.')),
        last_modified_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description("Timestamp of the spritesheet's last modification."),
          ),
        ),
        size_in_bytes: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.description('Total size of the spritesheet in bytes.'),
          ),
        ),
      }),
      v.description('Sprite source metadata.'),
    ),
  ),
  styles: v.record(
    v.string(),
    v.pipe(
      v.object({
        colors: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Distinct colors referenced by the style, for preview swatches.'),
          ),
        ),
        last_modified_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description("Timestamp of the style file's last modification."),
          ),
        ),
        layer_count: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
            ),
            v.description('Number of layers declared in the style JSON.'),
          ),
        ),
        path: v.pipe(v.string(), v.description('Path to the style JSON file.')),
        type: v.optional(
          v.union([
            v.pipe(StyleKindSchema, v.description('What kind of layers the style draws.')),
            v.null(),
          ]),
        ),
        version_hash: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Hash identifying the current style revision.'),
          ),
        ),
      }),
      v.description('Style metadata.'),
    ),
  ),
  tiles: v.record(
    v.string(),
    v.pipe(
      v.object({
        attribution: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Attribution text for the data source')),
        ),
        content_encoding: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional content encoding (e.g., "gzip", "deflate")'),
          ),
        ),
        content_type: v.pipe(
          v.string(),
          v.description(
            'MIME type for the tile data (e.g., "application/x-protobuf", "image/png")',
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Description of the tile source content')),
        ),
        last_modified_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description("Timestamp of the underlying source's last modification."),
          ),
        ),
        layer_count: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
            ),
            v.description('Number of vector layers declared by this source.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Human-readable name for the tile source')),
        ),
        tile_grid: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Tile grid the source is served in, when it is not the default Web Mercator grid',
            ),
          ),
        ),
      }),
      v.description(
        'Metadata for a tile source in the catalog.\n\nContains information needed to properly serve tiles from a source,\nincluding HTTP headers and human-readable metadata.',
      ),
    ),
  ),
})

export type Catalog = v.InferOutput<typeof CatalogSchema>

export const SpatialExtentSchema = v.pipe(
  v.object({
    bbox: v.array(v.array(v.number())),
    crs: v.string(),
    storageCrsBbox: v.optional(
      v.pipe(
        v.nullable(v.array(v.array(v.number()))),
        v.description("`bbox` in the CRS of the collection's grid, in its axis order."),
      ),
    ),
  }),
  v.description(
    "The bounding box of a collection or the dataset, in longitude and latitude and in the CRS of a collection's grid.",
  ),
)

export type SpatialExtent = v.InferOutput<typeof SpatialExtentSchema>

export const ExtentSchema = v.pipe(
  v.object({ spatial: SpatialExtentSchema }),
  v.description("Where a collection's or the dataset's data lies."),
)

export type Extent = v.InferOutput<typeof ExtentSchema>

export const LinkSchema = v.pipe(
  v.object({
    href: v.string(),
    rel: v.string(),
    templated: v.optional(v.pipe(v.boolean(), v.description('Whether `href` is a URI template.'))),
    title: v.string(),
    type: v.string(),
  }),
  v.description('A link from one OGC API resource to another.'),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const CollectionSchema = v.pipe(
  v.object({
    crs: v.pipe(
      v.array(v.string()),
      v.description('The CRSs the collection is served in, only the CRS of its grid.'),
    ),
    description: v.optional(v.nullable(v.string())),
    extent: ExtentSchema,
    id: v.string(),
    links: v.array(LinkSchema),
    storageCrs: v.pipe(v.string(), v.description("The CRS of the collection's grid.")),
    title: v.string(),
  }),
  v.description('A tile source as an OGC API collection.'),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionsSchema = v.pipe(
  v.object({ collections: v.array(CollectionSchema), links: v.array(LinkSchema) }),
  v.description('The collections the OGC API serves.'),
)

export type Collections = v.InferOutput<typeof CollectionsSchema>

export const ConformanceSchema = v.pipe(
  v.object({ conformsTo: v.array(v.string()) }),
  v.description('The conformance declaration of the OGC API.'),
)

export type Conformance = v.InferOutput<typeof ConformanceSchema>

export const DataTypeSchema = v.pipe(
  v.picklist(['map', 'vector']),
  v.description("What a source's tiles hold, in the terms of OGC API - Tiles."),
)

export type DataType = v.InferOutput<typeof DataTypeSchema>

export const FeatureCollectionTagSchema = v.pipe(
  v.literal('FeatureCollection'),
  v.description(
    '`"FeatureCollection"` discriminator for the top-level body. A unit enum so\nany other `type` (a bare `Feature`, `Geometry`, or garbage) fails to\ndeserialize with a clear serde error.',
  ),
)

export type FeatureCollectionTag = v.InferOutput<typeof FeatureCollectionTagSchema>

export const FeatureTagSchema = v.pipe(
  v.literal('Feature'),
  v.description('`"Feature"` discriminator for each member of the collection.'),
)

export type FeatureTag = v.InferOutput<typeof FeatureTagSchema>

export const LandingPageSchema = v.pipe(
  v.object({
    description: v.string(),
    extent: v.pipe(ExtentSchema, v.description('Where the data of all collections lies.')),
    links: v.array(LinkSchema),
    title: v.string(),
  }),
  v.description('The entry point of the OGC API.'),
)

export type LandingPage = v.InferOutput<typeof LandingPageSchema>

export const LayerSchema = v.pipe(
  v.object({
    dataType: DataTypeSchema,
    id: v.string(),
    maxTileMatrix: v.optional(v.nullable(v.string())),
    minTileMatrix: v.optional(v.nullable(v.string())),
  }),
  v.description('A layer of a vector tileset.'),
)

export type Layer = v.InferOutput<typeof LayerSchema>

export const StaticOverlayPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      'circle-color': v.pipe(
        v.nullable(v.string()),
        v.description('CSS color for `Point` geometries.'),
        v.metadata({ examples: ['#285DAA'] }),
      ),
      'circle-opacity': v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      'circle-radius': v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Radius in pixels at the rendered scale.'),
        v.metadata({ examples: [8] }),
      ),
      'circle-stroke-color': v.nullable(v.string()),
      'circle-stroke-opacity': v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      'circle-stroke-width': v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      'fill-color': v.pipe(
        v.nullable(v.string()),
        v.description('CSS color for `Polygon` fills.'),
        v.metadata({ examples: ['#95BEFA'] }),
      ),
      'fill-opacity': v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      'fill-outline-color': v.nullable(v.string()),
      'line-cap': v.pipe(
        v.nullable(v.string()),
        v.description('One of `butt`, `round`, `square`.'),
        v.metadata({ examples: ['round'] }),
      ),
      'line-color': v.pipe(
        v.nullable(v.string()),
        v.description('CSS color for `LineString` geometries (and `Polygon` outlines).'),
        v.metadata({ examples: ['#285DAA'] }),
      ),
      'line-join': v.pipe(
        v.nullable(v.string()),
        v.description('One of `miter`, `bevel`, `round`.'),
        v.metadata({ examples: ['round'] }),
      ),
      'line-opacity': v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      'line-width': v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Line width in pixels at the rendered scale.'),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  v.description(
    "Wire shape of a feature's `properties`, keyed by canonical `MapLibre`\npaint/layout names. Colors arrive as strings and are parsed in [`TryFrom`];\nenums and numbers are validated by serde. Unknown keys (`id`, `name`,\n`title`, …) are ignored.",
  ),
)

export type StaticOverlayProperties = v.InferOutput<typeof StaticOverlayPropertiesSchema>

export const StaticOverlayFeatureSchema = v.pipe(
  v.object({
    geometry: v.optional(
      v.pipe(
        v.any(),
        v.description(
          '`GeoJSON` geometry. `Point`/`MultiPoint` -> circle layer;\n`LineString`/`MultiLineString` -> line layer;\n`Polygon`/`MultiPolygon` -> fill (and optionally outline-line) layer.\n`GeometryCollection` and `null` are silently skipped.',
        ),
      ),
    ),
    properties: v.optional(
      v.union([
        v.pipe(
          StaticOverlayPropertiesSchema,
          v.description('Styling for this feature. All fields optional; unknown fields ignored.'),
        ),
        v.null(),
      ]),
    ),
    type: v.pipe(
      FeatureTagSchema,
      v.description('`GeoJSON` type discriminator. Must be `"Feature"`.'),
    ),
  }),
  v.description(
    'Wire shape of one `GeoJSON` `Feature`. A `null`/missing geometry is kept as\n`None` and skipped at apply time.',
  ),
)

export type StaticOverlayFeature = v.InferOutput<typeof StaticOverlayFeatureSchema>

export const StaticStyleOverlaySchema = v.pipe(
  v.object({
    features: v.pipe(
      v.array(StaticOverlayFeatureSchema),
      v.description('Features to overlay on the rendered base map, in draw order.'),
    ),
    type: v.pipe(
      FeatureCollectionTagSchema,
      v.description('`GeoJSON` type discriminator. Must be `"FeatureCollection"`.'),
    ),
  }),
  v.description(
    'Wire shape of the top-level body: a `GeoJSON` `FeatureCollection`. Doubles as\nthe `OpenAPI` request-body schema.',
  ),
)

export type StaticStyleOverlay = v.InferOutput<typeof StaticStyleOverlaySchema>

export const StyleDescriptionSchema = v.pipe(
  v.object({
    id: v.string(),
    links: v.array(LinkSchema),
    title: v.optional(v.nullable(v.string())),
  }),
  v.description('A style in the list, linking to its stylesheets.'),
)

export type StyleDescription = v.InferOutput<typeof StyleDescriptionSchema>

export const StylesSchema = v.pipe(
  v.object({ links: v.array(LinkSchema), styles: v.array(StyleDescriptionSchema) }),
  v.description('The styles the OGC API serves.'),
)

export type Styles = v.InferOutput<typeof StylesSchema>

export const TileMatrixSchema = v.pipe(
  v.object({
    cellSize: v.number(),
    id: v.string(),
    matrixHeight: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
    matrixWidth: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
    pointOfOrigin: v.array(v.number()),
    scaleDenominator: v.number(),
    tileHeight: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    tileWidth: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
  }),
  v.description('One zoom level of a tile matrix set.'),
)

export type TileMatrix = v.InferOutput<typeof TileMatrixSchema>

export const TileMatrixLimitsSchema = v.pipe(
  v.object({
    maxTileCol: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    maxTileRow: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    minTileCol: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    minTileRow: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    tileMatrix: v.string(),
  }),
  v.description('The tiles of one zoom that hold data.'),
)

export type TileMatrixLimits = v.InferOutput<typeof TileMatrixLimitsSchema>

export const TileMatrixSetSchema = v.pipe(
  v.object({
    crs: v.string(),
    id: v.string(),
    orderedAxes: v.array(v.string()),
    tileMatrices: v.array(TileMatrixSchema),
    uri: v.optional(v.nullable(v.string())),
  }),
  v.description(
    'A tile matrix set in the JSON encoding of OGC Two Dimensional Tile Matrix Set 2.0.',
  ),
)

export type TileMatrixSet = v.InferOutput<typeof TileMatrixSetSchema>

export const TileMatrixSetItemSchema = v.pipe(
  v.object({
    crs: v.string(),
    id: v.string(),
    links: v.array(LinkSchema),
    uri: v.optional(v.nullable(v.string())),
  }),
  v.description('One tile matrix set in the list, linking to its definition.'),
)

export type TileMatrixSetItem = v.InferOutput<typeof TileMatrixSetItemSchema>

export const TileMatrixSetsSchema = v.pipe(
  v.object({ tileMatrixSets: v.array(TileMatrixSetItemSchema) }),
  v.description('The tile matrix sets the OGC API serves.'),
)

export type TileMatrixSets = v.InferOutput<typeof TileMatrixSetsSchema>

export const TileSetSchema = v.pipe(
  v.object({
    crs: v.string(),
    dataType: DataTypeSchema,
    layers: v.optional(v.array(LayerSchema)),
    links: v.array(LinkSchema),
    tileMatrixSetLimits: v.array(TileMatrixLimitsSchema),
    tileMatrixSetURI: v.optional(v.nullable(v.string())),
    title: v.string(),
  }),
  v.description('The metadata of a tileset.'),
)

export type TileSet = v.InferOutput<typeof TileSetSchema>

export const TileSetItemSchema = v.pipe(
  v.object({
    crs: v.string(),
    dataType: DataTypeSchema,
    links: v.array(LinkSchema),
    tileMatrixSetURI: v.optional(v.nullable(v.string())),
    title: v.string(),
  }),
  v.description('A tileset in a list, linking to its metadata.'),
)

export type TileSetItem = v.InferOutput<typeof TileSetItemSchema>

export const TileSetsSchema = v.pipe(
  v.object({ links: v.array(LinkSchema), tilesets: v.array(TileSetItemSchema) }),
  v.description('The tilesets of a collection, map or style.'),
)

export type TileSets = v.InferOutput<typeof TileSetsSchema>

export const getSourceIdsHandler = defineHandler({ param: v.object({ source_ids: v.string() }) })

export const getSourceIdsZXYHandler = defineHandler({
  param: v.object({
    source_ids: v.string(),
    z: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    x: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    y: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
  }),
})

export const deleteCacheSourceIdHandler = defineHandler({
  param: v.object({ source_id: v.string() }),
})

export const getCatalogHandler = defineHandler({ response: CatalogSchema })

export const getFontFontstackStartEndHandler = defineHandler({
  param: v.object({
    fontstack: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    end: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
  }),
})

export const getHealthHandler = defineHandler({})

export const getOgcHandler = defineHandler({ response: LandingPageSchema })

export const getOgcApiHandler = defineHandler({})

export const getOgcCollectionsHandler = defineHandler({ response: CollectionsSchema })

export const getOgcCollectionsCollectionIdHandler = defineHandler({
  param: v.object({ collection_id: v.string() }),
  response: CollectionSchema,
})

export const getOgcCollectionsCollectionIdMapHandler = defineHandler({
  param: v.object({ collection_id: v.string() }),
  query: v.partial(
    v.object({
      width: v.pipe(
        v.unknown(),
        v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
      ),
      height: v.pipe(
        v.unknown(),
        v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
      ),
      bbox: v.nullable(v.string()),
      'bbox-crs': v.nullable(v.string()),
      center: v.nullable(v.string()),
      'center-crs': v.nullable(v.string()),
      'scale-denominator': v.pipe(
        v.unknown(),
        v.metadata({ format: 'double', type: ['number', 'null'] }),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', format: 'double' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      ),
    }),
  ),
})

export const getOgcCollectionsCollectionIdTilesHandler = defineHandler({
  param: v.object({ collection_id: v.string() }),
  response: TileSetsSchema,
})

export const getOgcCollectionsCollectionIdTilesTileMatrixSetIdHandler = defineHandler({
  param: v.object({ collection_id: v.string(), tile_matrix_set_id: v.string() }),
  response: TileSetSchema,
})

export const getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColHandler =
  defineHandler({
    param: v.object({
      collection_id: v.string(),
      tile_matrix_set_id: v.string(),
      tile_matrix: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      tile_row: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      tile_col: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
    }),
  })

export const getOgcConformanceHandler = defineHandler({ response: ConformanceSchema })

export const getOgcMapHandler = defineHandler({
  query: v.partial(
    v.object({
      width: v.pipe(
        v.unknown(),
        v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
      ),
      height: v.pipe(
        v.unknown(),
        v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
      ),
      bbox: v.nullable(v.string()),
      'bbox-crs': v.nullable(v.string()),
      center: v.nullable(v.string()),
      'center-crs': v.nullable(v.string()),
      'scale-denominator': v.pipe(
        v.unknown(),
        v.metadata({ format: 'double', type: ['number', 'null'] }),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', format: 'double' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      ),
      collections: v.nullable(v.string()),
    }),
  ),
})

export const getOgcMapTilesHandler = defineHandler({ response: TileSetsSchema })

export const getOgcMapTilesTileMatrixSetIdHandler = defineHandler({
  param: v.object({ tile_matrix_set_id: v.string() }),
  response: TileSetSchema,
})

export const getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColHandler = defineHandler({
  param: v.object({
    tile_matrix_set_id: v.string(),
    tile_matrix: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    tile_row: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    tile_col: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
  }),
})

export const getOgcStylesHandler = defineHandler({ response: StylesSchema })

export const getOgcStylesStyleIdHandler = defineHandler({
  param: v.object({ style_id: v.string() }),
})

export const getOgcStylesStyleIdMapHandler = defineHandler({
  param: v.object({ style_id: v.string() }),
  query: v.partial(
    v.object({
      width: v.pipe(
        v.unknown(),
        v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
      ),
      height: v.pipe(
        v.unknown(),
        v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
      ),
      bbox: v.nullable(v.string()),
      'bbox-crs': v.nullable(v.string()),
      center: v.nullable(v.string()),
      'center-crs': v.nullable(v.string()),
      'scale-denominator': v.pipe(
        v.unknown(),
        v.metadata({ format: 'double', type: ['number', 'null'] }),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', format: 'double' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      ),
    }),
  ),
})

export const getOgcStylesStyleIdMapTilesHandler = defineHandler({
  param: v.object({ style_id: v.string() }),
  response: TileSetsSchema,
})

export const getOgcStylesStyleIdMapTilesTileMatrixSetIdHandler = defineHandler({
  param: v.object({ style_id: v.string(), tile_matrix_set_id: v.string() }),
  response: TileSetSchema,
})

export const getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColHandler =
  defineHandler({
    param: v.object({
      style_id: v.string(),
      tile_matrix_set_id: v.string(),
      tile_matrix: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      tile_row: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      tile_col: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
    }),
  })

export const getOgcTileMatrixSetsHandler = defineHandler({ response: TileMatrixSetsSchema })

export const getOgcTileMatrixSetsTileMatrixSetIdHandler = defineHandler({
  param: v.object({ tile_matrix_set_id: v.string() }),
  response: TileMatrixSetSchema,
})

export const getSdfSpriteSourceIdsJsonHandler = defineHandler({
  param: v.object({ source_ids: v.string() }),
})

export const getSdfSpriteSourceIdsPngHandler = defineHandler({
  param: v.object({ source_ids: v.string() }),
})

export const getSpriteSourceIdsJsonHandler = defineHandler({
  param: v.object({ source_ids: v.string() }),
})

export const getSpriteSourceIdsPngHandler = defineHandler({
  param: v.object({ source_ids: v.string() }),
})

export const getStyleStyleIdHandler = defineHandler({ param: v.object({ style_id: v.string() }) })

export const getStyleStyleIdZXYFormatHandler = defineHandler({
  param: v.object({
    style_id: v.string(),
    z: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    x: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    y: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    format: v.pipe(
      v.picklist(['png', 'jpg', 'webp']),
      v.description('Image format requested in the URL.'),
    ),
  }),
})

export const getStyleStyleIdStaticCameraSizeFormatHandler = defineHandler({
  param: v.object({
    style_id: v.string(),
    camera: v.string(),
    size: v.string(),
    format: v.pipe(
      v.picklist(['png', 'jpg', 'webp']),
      v.description('Image format requested in the URL.'),
    ),
  }),
})

export const postStyleStyleIdStaticCameraSizeFormatHandler = defineHandler({
  param: v.object({
    style_id: v.string(),
    camera: v.string(),
    size: v.string(),
    format: v.pipe(
      v.picklist(['png', 'jpg', 'webp']),
      v.description('Image format requested in the URL.'),
    ),
  }),
  json: StaticStyleOverlaySchema,
})
