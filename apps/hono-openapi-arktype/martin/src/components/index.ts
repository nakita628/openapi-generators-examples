import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FontFormatSchema = type("'otf' | 'ttf' | 'ttc'")
  .describe(
    'Source font file container format.\n\nThe string serialization (serde and `strum`) is the lowercase file\nextension, so [`FontFormat::VARIANTS`] doubles as the list of recognised\nfont extensions and [`str::parse`] maps an extension back to a variant.',
  )
  .configure({ ref: 'FontFormat' })

export type FontFormat = typeof FontFormatSchema.infer

export const RenderingSettingsSchema = type({
  max_static_height: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Largest height of a static image in pixels, before the pixel ratio.'),
  max_static_width: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Largest width of a static image in pixels, before the pixel ratio.'),
  pixel_ratios: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  )
    .array()
    .describe('The `@{n}x` pixel ratios rendered tiles and static images are served at.'),
  tile_size: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Width and height of a rendered XYZ tile in pixels, before the pixel ratio.'),
})
  .describe('Limits of the rendered tile and static image endpoints.')
  .configure({ ref: 'RenderingSettings' })

export type RenderingSettings = typeof RenderingSettingsSchema.infer

export const StyleKindSchema = type("'vector' | 'raster' | 'hybrid'")
  .describe('What kind of layers a `MapLibre` style draws.')
  .configure({ ref: 'StyleKind' })

export type StyleKind = typeof StyleKindSchema.infer

export const CatalogSchema = type({
  fonts: type({
    '[string]': type({
      end: type('number.integer >= 0').describe('Last Unicode codepoint available.'),
      family: type('string').describe('Font family name (e.g., "Arial").'),
      'format?': type(FontFormatSchema.describe('Source font file container format.')).or('null'),
      glyphs: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      ).describe('Total number of glyphs in this font.'),
      'last_modified_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe("Timestamp of the source font file's last modification."),
      start: type('number.integer >= 0').describe('First Unicode codepoint available.'),
      'style?': type('string | null').describe(
        'Font style (e.g., "Bold", "Italic").\n\nNone for regular style.',
      ),
    }).describe('Font metadata including family, style, glyph count, and Unicode range.'),
  }),
  settings: type({
    metrics: type('boolean').describe('Whether Prometheus metrics are served at `/_/metrics`.'),
    ogc_api: type('boolean').describe('Whether the OGC API is served under `/ogc`.'),
    purge_cache: type('boolean').describe(
      "Whether `DELETE /cache/{source_id}` drops a source's cached tiles.",
    ),
    rendering: type(
      RenderingSettingsSchema.describe(
        'Limits of the rendered tile and static image endpoints, or `null` when this server does not render.',
      ),
    ).or('null'),
  }).describe('Optional server features, so a client offers only what this server serves.'),
  sprites: type({
    '[string]': type({
      images: type('string[]').describe('Available sprite image names.'),
      'last_modified_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe("Timestamp of the spritesheet's last modification."),
      'size_in_bytes?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('Total size of the spritesheet in bytes.'),
    }).describe('Sprite source metadata.'),
  }),
  styles: type({
    '[string]': type({
      'colors?': type('string[] | null').describe(
        'Distinct colors referenced by the style, for preview swatches.',
      ),
      'last_modified_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe("Timestamp of the style file's last modification."),
      'layer_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
      ).describe('Number of layers declared in the style JSON.'),
      path: type('string').describe('Path to the style JSON file.'),
      'type?': type(StyleKindSchema.describe('What kind of layers the style draws.')).or('null'),
      'version_hash?': type('string | null').describe(
        'Hash identifying the current style revision.',
      ),
    }).describe('Style metadata.'),
  }),
  tiles: type({
    '[string]': type({
      'attribution?': type('string | null').describe('Attribution text for the data source'),
      'content_encoding?': type('string | null').describe(
        'Optional content encoding (e.g., "gzip", "deflate")',
      ),
      content_type: type('string').describe(
        'MIME type for the tile data (e.g., "application/x-protobuf", "image/png")',
      ),
      'description?': type('string | null').describe('Description of the tile source content'),
      'last_modified_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe("Timestamp of the underlying source's last modification."),
      'layer_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
      ).describe('Number of vector layers declared by this source.'),
      'name?': type('string | null').describe('Human-readable name for the tile source'),
      'tile_grid?': type('string | null').describe(
        'Tile grid the source is served in, when it is not the default Web Mercator grid',
      ),
    }).describe(
      'Metadata for a tile source in the catalog.\n\nContains information needed to properly serve tiles from a source,\nincluding HTTP headers and human-readable metadata.',
    ),
  }),
}).configure({ ref: 'Catalog' })

export type Catalog = typeof CatalogSchema.infer

export const SpatialExtentSchema = type({
  bbox: 'number[][]',
  crs: 'string',
  'storageCrsBbox?': type('number[][] | null').describe(
    "`bbox` in the CRS of the collection's grid, in its axis order.",
  ),
})
  .describe(
    "The bounding box of a collection or the dataset, in longitude and latitude and in the CRS of a collection's grid.",
  )
  .configure({ ref: 'SpatialExtent' })

export type SpatialExtent = typeof SpatialExtentSchema.infer

export const ExtentSchema = type({ spatial: SpatialExtentSchema })
  .describe("Where a collection's or the dataset's data lies.")
  .configure({ ref: 'Extent' })

export type Extent = typeof ExtentSchema.infer

export const LinkSchema = type({
  href: 'string',
  rel: 'string',
  'templated?': type('boolean').describe('Whether `href` is a URI template.'),
  title: 'string',
  type: 'string',
})
  .describe('A link from one OGC API resource to another.')
  .configure({ ref: 'Link' })

export type Link = typeof LinkSchema.infer

export const CollectionSchema = type({
  crs: type('string[]').describe('The CRSs the collection is served in, only the CRS of its grid.'),
  'description?': 'string | null',
  extent: ExtentSchema,
  id: 'string',
  links: type(LinkSchema).array(),
  storageCrs: type('string').describe("The CRS of the collection's grid."),
  title: 'string',
})
  .describe('A tile source as an OGC API collection.')
  .configure({ ref: 'Collection' })

export type Collection = typeof CollectionSchema.infer

export const CollectionsSchema = type({
  collections: type(CollectionSchema).array(),
  links: type(LinkSchema).array(),
})
  .describe('The collections the OGC API serves.')
  .configure({ ref: 'Collections' })

export type Collections = typeof CollectionsSchema.infer

export const ConformanceSchema = type({ conformsTo: 'string[]' })
  .describe('The conformance declaration of the OGC API.')
  .configure({ ref: 'Conformance' })

export type Conformance = typeof ConformanceSchema.infer

export const DataTypeSchema = type("'map' | 'vector'")
  .describe("What a source's tiles hold, in the terms of OGC API - Tiles.")
  .configure({ ref: 'DataType' })

export type DataType = typeof DataTypeSchema.infer

export const FeatureCollectionTagSchema = type("'FeatureCollection'")
  .describe(
    '`"FeatureCollection"` discriminator for the top-level body. A unit enum so\nany other `type` (a bare `Feature`, `Geometry`, or garbage) fails to\ndeserialize with a clear serde error.',
  )
  .configure({ ref: 'FeatureCollectionTag' })

export type FeatureCollectionTag = typeof FeatureCollectionTagSchema.infer

export const FeatureTagSchema = type("'Feature'")
  .describe('`"Feature"` discriminator for each member of the collection.')
  .configure({ ref: 'FeatureTag' })

export type FeatureTag = typeof FeatureTagSchema.infer

export const LandingPageSchema = type({
  description: 'string',
  extent: ExtentSchema.describe('Where the data of all collections lies.'),
  links: type(LinkSchema).array(),
  title: 'string',
})
  .describe('The entry point of the OGC API.')
  .configure({ ref: 'LandingPage' })

export type LandingPage = typeof LandingPageSchema.infer

export const LayerSchema = type({
  dataType: DataTypeSchema,
  id: 'string',
  'maxTileMatrix?': 'string | null',
  'minTileMatrix?': 'string | null',
})
  .describe('A layer of a vector tileset.')
  .configure({ ref: 'Layer' })

export type Layer = typeof LayerSchema.infer

export const StaticOverlayPropertiesSchema = type({
  'circle-color?': type('string | null').describe('CSS color for `Point` geometries.'),
  'circle-opacity?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'circle-radius?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Radius in pixels at the rendered scale.'),
  'circle-stroke-color?': 'string | null',
  'circle-stroke-opacity?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'circle-stroke-width?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'fill-color?': type('string | null').describe('CSS color for `Polygon` fills.'),
  'fill-opacity?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'fill-outline-color?': 'string | null',
  'line-cap?': type('string | null').describe('One of `butt`, `round`, `square`.'),
  'line-color?': type('string | null').describe(
    'CSS color for `LineString` geometries (and `Polygon` outlines).',
  ),
  'line-join?': type('string | null').describe('One of `miter`, `bevel`, `round`.'),
  'line-opacity?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'line-width?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('Line width in pixels at the rendered scale.'),
})
  .describe(
    "Wire shape of a feature's `properties`, keyed by canonical `MapLibre`\npaint/layout names. Colors arrive as strings and are parsed in [`TryFrom`];\nenums and numbers are validated by serde. Unknown keys (`id`, `name`,\n`title`, …) are ignored.",
  )
  .configure({ ref: 'StaticOverlayProperties' })

export type StaticOverlayProperties = typeof StaticOverlayPropertiesSchema.infer

export const StaticOverlayFeatureSchema = type({
  'geometry?': type('unknown').describe(
    '`GeoJSON` geometry. `Point`/`MultiPoint` -> circle layer;\n`LineString`/`MultiLineString` -> line layer;\n`Polygon`/`MultiPolygon` -> fill (and optionally outline-line) layer.\n`GeometryCollection` and `null` are silently skipped.',
  ),
  'properties?': type(
    StaticOverlayPropertiesSchema.describe(
      'Styling for this feature. All fields optional; unknown fields ignored.',
    ),
  ).or('null'),
  type: FeatureTagSchema.describe('`GeoJSON` type discriminator. Must be `"Feature"`.'),
})
  .describe(
    'Wire shape of one `GeoJSON` `Feature`. A `null`/missing geometry is kept as\n`None` and skipped at apply time.',
  )
  .configure({ ref: 'StaticOverlayFeature' })

export type StaticOverlayFeature = typeof StaticOverlayFeatureSchema.infer

export const StaticStyleOverlaySchema = type({
  features: type(StaticOverlayFeatureSchema)
    .array()
    .describe('Features to overlay on the rendered base map, in draw order.'),
  type: FeatureCollectionTagSchema.describe(
    '`GeoJSON` type discriminator. Must be `"FeatureCollection"`.',
  ),
})
  .describe(
    'Wire shape of the top-level body: a `GeoJSON` `FeatureCollection`. Doubles as\nthe `OpenAPI` request-body schema.',
  )
  .configure({ ref: 'StaticStyleOverlay' })

export type StaticStyleOverlay = typeof StaticStyleOverlaySchema.infer

export const StyleDescriptionSchema = type({
  id: 'string',
  links: type(LinkSchema).array(),
  'title?': 'string | null',
})
  .describe('A style in the list, linking to its stylesheets.')
  .configure({ ref: 'StyleDescription' })

export type StyleDescription = typeof StyleDescriptionSchema.infer

export const StylesSchema = type({
  links: type(LinkSchema).array(),
  styles: type(StyleDescriptionSchema).array(),
})
  .describe('The styles the OGC API serves.')
  .configure({ ref: 'Styles' })

export type Styles = typeof StylesSchema.infer

export const TileMatrixSchema = type({
  cellSize: 'number',
  id: 'string',
  matrixHeight: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  matrixWidth: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  pointOfOrigin: 'number[]',
  scaleDenominator: 'number',
  tileHeight: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  tileWidth: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
})
  .describe('One zoom level of a tile matrix set.')
  .configure({ ref: 'TileMatrix' })

export type TileMatrix = typeof TileMatrixSchema.infer

export const TileMatrixLimitsSchema = type({
  maxTileCol: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  maxTileRow: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  minTileCol: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  minTileRow: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  tileMatrix: 'string',
})
  .describe('The tiles of one zoom that hold data.')
  .configure({ ref: 'TileMatrixLimits' })

export type TileMatrixLimits = typeof TileMatrixLimitsSchema.infer

export const TileMatrixSetSchema = type({
  crs: 'string',
  id: 'string',
  orderedAxes: 'string[]',
  tileMatrices: type(TileMatrixSchema).array(),
  'uri?': 'string | null',
})
  .describe('A tile matrix set in the JSON encoding of OGC Two Dimensional Tile Matrix Set 2.0.')
  .configure({ ref: 'TileMatrixSet' })

export type TileMatrixSet = typeof TileMatrixSetSchema.infer

export const TileMatrixSetItemSchema = type({
  crs: 'string',
  id: 'string',
  links: type(LinkSchema).array(),
  'uri?': 'string | null',
})
  .describe('One tile matrix set in the list, linking to its definition.')
  .configure({ ref: 'TileMatrixSetItem' })

export type TileMatrixSetItem = typeof TileMatrixSetItemSchema.infer

export const TileMatrixSetsSchema = type({ tileMatrixSets: type(TileMatrixSetItemSchema).array() })
  .describe('The tile matrix sets the OGC API serves.')
  .configure({ ref: 'TileMatrixSets' })

export type TileMatrixSets = typeof TileMatrixSetsSchema.infer

export const TileSetSchema = type({
  crs: 'string',
  dataType: DataTypeSchema,
  'layers?': type(LayerSchema).array(),
  links: type(LinkSchema).array(),
  tileMatrixSetLimits: type(TileMatrixLimitsSchema).array(),
  'tileMatrixSetURI?': 'string | null',
  title: 'string',
})
  .describe('The metadata of a tileset.')
  .configure({ ref: 'TileSet' })

export type TileSet = typeof TileSetSchema.infer

export const TileSetItemSchema = type({
  crs: 'string',
  dataType: DataTypeSchema,
  links: type(LinkSchema).array(),
  'tileMatrixSetURI?': 'string | null',
  title: 'string',
})
  .describe('A tileset in a list, linking to its metadata.')
  .configure({ ref: 'TileSetItem' })

export type TileSetItem = typeof TileSetItemSchema.infer

export const TileSetsSchema = type({
  links: type(LinkSchema).array(),
  tilesets: type(TileSetItemSchema).array(),
})
  .describe('The tilesets of a collection, map or style.')
  .configure({ ref: 'TileSets' })

export type TileSets = typeof TileSetsSchema.infer
