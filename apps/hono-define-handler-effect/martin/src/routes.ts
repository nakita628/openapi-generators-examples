import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const FontFormatSchema = Schema.Literals(['otf', 'ttf', 'ttc']).annotate({
  description:
    'Source font file container format.\n\nThe string serialization (serde and `strum`) is the lowercase file\nextension, so [`FontFormat::VARIANTS`] doubles as the list of recognised\nfont extensions and [`str::parse`] maps an extension back to a variant.',
})

export type FontFormat = Schema.Schema.Type<typeof FontFormatSchema>

export const RenderingSettingsSchema = Schema.Struct({
  max_static_height: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({
    description: 'Largest height of a static image in pixels, before the pixel ratio.',
  }),
  max_static_width: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ description: 'Largest width of a static image in pixels, before the pixel ratio.' }),
  pixel_ratios: Schema.Array(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  ).annotate({
    description: 'The `@{n}x` pixel ratios rendered tiles and static images are served at.',
  }),
  tile_size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Width and height of a rendered XYZ tile in pixels, before the pixel ratio.',
  }),
}).annotate({ description: 'Limits of the rendered tile and static image endpoints.' })

export type RenderingSettings = Schema.Schema.Type<typeof RenderingSettingsSchema>

export const StyleKindSchema = Schema.Literals(['vector', 'raster', 'hybrid']).annotate({
  description: 'What kind of layers a `MapLibre` style draws.',
})

export type StyleKind = Schema.Schema.Type<typeof StyleKindSchema>

export const CatalogSchema = Schema.Struct({
  fonts: Schema.Record(
    Schema.String,
    Schema.Struct({
      end: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Last Unicode codepoint available.',
      }),
      family: Schema.String.annotate({ description: 'Font family name (e.g., "Arial").' }),
      format: Schema.optionalKey(
        Schema.Union([
          FontFormatSchema.annotate({ description: 'Source font file container format.' }),
          Schema.Null,
        ]),
      ),
      glyphs: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Total number of glyphs in this font.',
      }),
      last_modified_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: "Timestamp of the source font file's last modification." }),
      ),
      start: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'First Unicode codepoint available.',
      }),
      style: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Font style (e.g., "Bold", "Italic").\n\nNone for regular style.',
        }),
      ),
    }).annotate({
      description: 'Font metadata including family, style, glyph count, and Unicode range.',
    }),
  ),
  settings: Schema.Struct({
    metrics: Schema.Boolean.annotate({
      description: 'Whether Prometheus metrics are served at `/_/metrics`.',
    }),
    ogc_api: Schema.Boolean.annotate({
      description: 'Whether the OGC API is served under `/ogc`.',
    }),
    purge_cache: Schema.Boolean.annotate({
      description: "Whether `DELETE /cache/{source_id}` drops a source's cached tiles.",
    }),
    rendering: Schema.Union([
      RenderingSettingsSchema.annotate({
        description:
          'Limits of the rendered tile and static image endpoints, or `null` when this server does not render.',
      }),
      Schema.Null,
    ]),
  }).annotate({
    description: 'Optional server features, so a client offers only what this server serves.',
  }),
  sprites: Schema.Record(
    Schema.String,
    Schema.Struct({
      images: Schema.Array(Schema.String).annotate({
        description: 'Available sprite image names.',
      }),
      last_modified_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: "Timestamp of the spritesheet's last modification." }),
      ),
      size_in_bytes: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          )
          .annotate({ description: 'Total size of the spritesheet in bytes.' }),
      ),
    }).annotate({ description: 'Sprite source metadata.' }),
  ),
  styles: Schema.Record(
    Schema.String,
    Schema.Struct({
      colors: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.String)).annotate({
          description: 'Distinct colors referenced by the style, for preview swatches.',
        }),
      ),
      last_modified_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: "Timestamp of the style file's last modification." }),
      ),
      layer_count: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        ).annotate({ description: 'Number of layers declared in the style JSON.' }),
      ),
      path: Schema.String.annotate({ description: 'Path to the style JSON file.' }),
      type: Schema.optionalKey(
        Schema.Union([
          StyleKindSchema.annotate({ description: 'What kind of layers the style draws.' }),
          Schema.Null,
        ]),
      ),
      version_hash: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Hash identifying the current style revision.',
        }),
      ),
    }).annotate({ description: 'Style metadata.' }),
  ),
  tiles: Schema.Record(
    Schema.String,
    Schema.Struct({
      attribution: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Attribution text for the data source',
        }),
      ),
      content_encoding: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Optional content encoding (e.g., "gzip", "deflate")',
        }),
      ),
      content_type: Schema.String.annotate({
        description: 'MIME type for the tile data (e.g., "application/x-protobuf", "image/png")',
      }),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Description of the tile source content',
        }),
      ),
      last_modified_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: "Timestamp of the underlying source's last modification." }),
      ),
      layer_count: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        ).annotate({ description: 'Number of vector layers declared by this source.' }),
      ),
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Human-readable name for the tile source',
        }),
      ),
      tile_grid: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Tile grid the source is served in, when it is not the default Web Mercator grid',
        }),
      ),
    }).annotate({
      description:
        'Metadata for a tile source in the catalog.\n\nContains information needed to properly serve tiles from a source,\nincluding HTTP headers and human-readable metadata.',
    }),
  ),
})

export type Catalog = Schema.Schema.Type<typeof CatalogSchema>

export const SpatialExtentSchema = Schema.Struct({
  bbox: Schema.Array(Schema.Array(Schema.Number)),
  crs: Schema.String,
  storageCrsBbox: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Array(Schema.Number))).annotate({
      description: "`bbox` in the CRS of the collection's grid, in its axis order.",
    }),
  ),
}).annotate({
  description:
    "The bounding box of a collection or the dataset, in longitude and latitude and in the CRS of a collection's grid.",
})

export type SpatialExtent = Schema.Schema.Type<typeof SpatialExtentSchema>

export const ExtentSchema = Schema.Struct({ spatial: SpatialExtentSchema }).annotate({
  description: "Where a collection's or the dataset's data lies.",
})

export type Extent = Schema.Schema.Type<typeof ExtentSchema>

export const LinkSchema = Schema.Struct({
  href: Schema.String,
  rel: Schema.String,
  templated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether `href` is a URI template.' }),
  ),
  title: Schema.String,
  type: Schema.String,
}).annotate({ description: 'A link from one OGC API resource to another.' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const CollectionSchema = Schema.Struct({
  crs: Schema.Array(Schema.String).annotate({
    description: 'The CRSs the collection is served in, only the CRS of its grid.',
  }),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extent: ExtentSchema,
  id: Schema.String,
  links: Schema.Array(LinkSchema),
  storageCrs: Schema.String.annotate({ description: "The CRS of the collection's grid." }),
  title: Schema.String,
}).annotate({ description: 'A tile source as an OGC API collection.' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionsSchema = Schema.Struct({
  collections: Schema.Array(CollectionSchema),
  links: Schema.Array(LinkSchema),
}).annotate({ description: 'The collections the OGC API serves.' })

export type Collections = Schema.Schema.Type<typeof CollectionsSchema>

export const ConformanceSchema = Schema.Struct({
  conformsTo: Schema.Array(Schema.String),
}).annotate({ description: 'The conformance declaration of the OGC API.' })

export type Conformance = Schema.Schema.Type<typeof ConformanceSchema>

export const DataTypeSchema = Schema.Literals(['map', 'vector']).annotate({
  description: "What a source's tiles hold, in the terms of OGC API - Tiles.",
})

export type DataType = Schema.Schema.Type<typeof DataTypeSchema>

export const FeatureCollectionTagSchema = Schema.Literal('FeatureCollection').annotate({
  description:
    '`"FeatureCollection"` discriminator for the top-level body. A unit enum so\nany other `type` (a bare `Feature`, `Geometry`, or garbage) fails to\ndeserialize with a clear serde error.',
})

export type FeatureCollectionTag = Schema.Schema.Type<typeof FeatureCollectionTagSchema>

export const FeatureTagSchema = Schema.Literal('Feature').annotate({
  description: '`"Feature"` discriminator for each member of the collection.',
})

export type FeatureTag = Schema.Schema.Type<typeof FeatureTagSchema>

export const LandingPageSchema = Schema.Struct({
  description: Schema.String,
  extent: ExtentSchema.annotate({ description: 'Where the data of all collections lies.' }),
  links: Schema.Array(LinkSchema),
  title: Schema.String,
}).annotate({ description: 'The entry point of the OGC API.' })

export type LandingPage = Schema.Schema.Type<typeof LandingPageSchema>

export const LayerSchema = Schema.Struct({
  dataType: DataTypeSchema,
  id: Schema.String,
  maxTileMatrix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  minTileMatrix: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'A layer of a vector tileset.' })

export type Layer = Schema.Schema.Type<typeof LayerSchema>

export const StaticOverlayPropertiesSchema = Schema.Struct({
  'circle-color': Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'CSS color for `Point` geometries.',
      jsonSchemaExamples: ['#285DAA'],
    }),
  ),
  'circle-opacity': Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  'circle-radius': Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Radius in pixels at the rendered scale.', jsonSchemaExamples: [8] }),
  ),
  'circle-stroke-color': Schema.optionalKey(Schema.NullOr(Schema.String)),
  'circle-stroke-opacity': Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  'circle-stroke-width': Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  'fill-color': Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'CSS color for `Polygon` fills.',
      jsonSchemaExamples: ['#95BEFA'],
    }),
  ),
  'fill-opacity': Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  'fill-outline-color': Schema.optionalKey(Schema.NullOr(Schema.String)),
  'line-cap': Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'One of `butt`, `round`, `square`.',
      jsonSchemaExamples: ['round'],
    }),
  ),
  'line-color': Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'CSS color for `LineString` geometries (and `Polygon` outlines).',
      jsonSchemaExamples: ['#285DAA'],
    }),
  ),
  'line-join': Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'One of `miter`, `bevel`, `round`.',
      jsonSchemaExamples: ['round'],
    }),
  ),
  'line-opacity': Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  'line-width': Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: 'Line width in pixels at the rendered scale.',
      jsonSchemaExamples: [2],
    }),
  ),
}).annotate({
  description:
    "Wire shape of a feature's `properties`, keyed by canonical `MapLibre`\npaint/layout names. Colors arrive as strings and are parsed in [`TryFrom`];\nenums and numbers are validated by serde. Unknown keys (`id`, `name`,\n`title`, …) are ignored.",
})

export type StaticOverlayProperties = Schema.Schema.Type<typeof StaticOverlayPropertiesSchema>

export const StaticOverlayFeatureSchema = Schema.Struct({
  geometry: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        '`GeoJSON` geometry. `Point`/`MultiPoint` -> circle layer;\n`LineString`/`MultiLineString` -> line layer;\n`Polygon`/`MultiPolygon` -> fill (and optionally outline-line) layer.\n`GeometryCollection` and `null` are silently skipped.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Union([
      StaticOverlayPropertiesSchema.annotate({
        description: 'Styling for this feature. All fields optional; unknown fields ignored.',
      }),
      Schema.Null,
    ]),
  ),
  type: FeatureTagSchema.annotate({
    description: '`GeoJSON` type discriminator. Must be `"Feature"`.',
  }),
}).annotate({
  description:
    'Wire shape of one `GeoJSON` `Feature`. A `null`/missing geometry is kept as\n`None` and skipped at apply time.',
})

export type StaticOverlayFeature = Schema.Schema.Type<typeof StaticOverlayFeatureSchema>

export const StaticStyleOverlaySchema = Schema.Struct({
  features: Schema.Array(StaticOverlayFeatureSchema).annotate({
    description: 'Features to overlay on the rendered base map, in draw order.',
  }),
  type: FeatureCollectionTagSchema.annotate({
    description: '`GeoJSON` type discriminator. Must be `"FeatureCollection"`.',
  }),
}).annotate({
  description:
    'Wire shape of the top-level body: a `GeoJSON` `FeatureCollection`. Doubles as\nthe `OpenAPI` request-body schema.',
})

export type StaticStyleOverlay = Schema.Schema.Type<typeof StaticStyleOverlaySchema>

export const StyleDescriptionSchema = Schema.Struct({
  id: Schema.String,
  links: Schema.Array(LinkSchema),
  title: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'A style in the list, linking to its stylesheets.' })

export type StyleDescription = Schema.Schema.Type<typeof StyleDescriptionSchema>

export const StylesSchema = Schema.Struct({
  links: Schema.Array(LinkSchema),
  styles: Schema.Array(StyleDescriptionSchema),
}).annotate({ description: 'The styles the OGC API serves.' })

export type Styles = Schema.Schema.Type<typeof StylesSchema>

export const TileMatrixSchema = Schema.Struct({
  cellSize: Schema.Number,
  id: Schema.String,
  matrixHeight: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  matrixWidth: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  pointOfOrigin: Schema.Array(Schema.Number),
  scaleDenominator: Schema.Number,
  tileHeight: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  tileWidth: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
}).annotate({ description: 'One zoom level of a tile matrix set.' })

export type TileMatrix = Schema.Schema.Type<typeof TileMatrixSchema>

export const TileMatrixLimitsSchema = Schema.Struct({
  maxTileCol: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  maxTileRow: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  minTileCol: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  minTileRow: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  tileMatrix: Schema.String,
}).annotate({ description: 'The tiles of one zoom that hold data.' })

export type TileMatrixLimits = Schema.Schema.Type<typeof TileMatrixLimitsSchema>

export const TileMatrixSetSchema = Schema.Struct({
  crs: Schema.String,
  id: Schema.String,
  orderedAxes: Schema.Array(Schema.String),
  tileMatrices: Schema.Array(TileMatrixSchema),
  uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({
  description: 'A tile matrix set in the JSON encoding of OGC Two Dimensional Tile Matrix Set 2.0.',
})

export type TileMatrixSet = Schema.Schema.Type<typeof TileMatrixSetSchema>

export const TileMatrixSetItemSchema = Schema.Struct({
  crs: Schema.String,
  id: Schema.String,
  links: Schema.Array(LinkSchema),
  uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'One tile matrix set in the list, linking to its definition.' })

export type TileMatrixSetItem = Schema.Schema.Type<typeof TileMatrixSetItemSchema>

export const TileMatrixSetsSchema = Schema.Struct({
  tileMatrixSets: Schema.Array(TileMatrixSetItemSchema),
}).annotate({ description: 'The tile matrix sets the OGC API serves.' })

export type TileMatrixSets = Schema.Schema.Type<typeof TileMatrixSetsSchema>

export const TileSetSchema = Schema.Struct({
  crs: Schema.String,
  dataType: DataTypeSchema,
  layers: Schema.optionalKey(Schema.Array(LayerSchema)),
  links: Schema.Array(LinkSchema),
  tileMatrixSetLimits: Schema.Array(TileMatrixLimitsSchema),
  tileMatrixSetURI: Schema.optionalKey(Schema.NullOr(Schema.String)),
  title: Schema.String,
}).annotate({ description: 'The metadata of a tileset.' })

export type TileSet = Schema.Schema.Type<typeof TileSetSchema>

export const TileSetItemSchema = Schema.Struct({
  crs: Schema.String,
  dataType: DataTypeSchema,
  links: Schema.Array(LinkSchema),
  tileMatrixSetURI: Schema.optionalKey(Schema.NullOr(Schema.String)),
  title: Schema.String,
}).annotate({ description: 'A tileset in a list, linking to its metadata.' })

export type TileSetItem = Schema.Schema.Type<typeof TileSetItemSchema>

export const TileSetsSchema = Schema.Struct({
  links: Schema.Array(LinkSchema),
  tilesets: Schema.Array(TileSetItemSchema),
}).annotate({ description: 'The tilesets of a collection, map or style.' })

export type TileSets = Schema.Schema.Type<typeof TileSetsSchema>

export const getSourceIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String })),
})

export const getSourceIdsZXYHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_ids: Schema.String,
      z: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
})

export const deleteCacheSourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source_id: Schema.String })),
})

export const getCatalogHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CatalogSchema),
})

export const getFontFontstackStartEndHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fontstack: Schema.String,
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
})

export const getHealthHandler = defineHandler({})

export const getOgcHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LandingPageSchema),
})

export const getOgcApiHandler = defineHandler({})

export const getOgcCollectionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CollectionsSchema),
})

export const getOgcCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const getOgcCollectionsCollectionIdMapHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      height: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
      'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
      center: Schema.optionalKey(Schema.NullOr(Schema.String)),
      'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
      'scale-denominator': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const getOgcCollectionsCollectionIdTilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TileSetsSchema),
})

export const getOgcCollectionsCollectionIdTilesTileMatrixSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collection_id: Schema.String, tile_matrix_set_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TileSetSchema),
})

export const getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        collection_id: Schema.String,
        tile_matrix_set_id: Schema.String,
        tile_matrix: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        tile_row: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        tile_col: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      }),
    ),
  })

export const getOgcConformanceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ConformanceSchema),
})

export const getOgcMapHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      height: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
      'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
      center: Schema.optionalKey(Schema.NullOr(Schema.String)),
      'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
      'scale-denominator': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
      collections: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
})

export const getOgcMapTilesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TileSetsSchema),
})

export const getOgcMapTilesTileMatrixSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tile_matrix_set_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TileSetSchema),
})

export const getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tile_matrix_set_id: Schema.String,
      tile_matrix: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      tile_row: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      tile_col: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
})

export const getOgcStylesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StylesSchema),
})

export const getOgcStylesStyleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })),
})

export const getOgcStylesStyleIdMapHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      height: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
      'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
      center: Schema.optionalKey(Schema.NullOr(Schema.String)),
      'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
      'scale-denominator': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const getOgcStylesStyleIdMapTilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TileSetsSchema),
})

export const getOgcStylesStyleIdMapTilesTileMatrixSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ style_id: Schema.String, tile_matrix_set_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TileSetSchema),
})

export const getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        style_id: Schema.String,
        tile_matrix_set_id: Schema.String,
        tile_matrix: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        tile_row: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        tile_col: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      }),
    ),
  })

export const getOgcTileMatrixSetsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TileMatrixSetsSchema),
})

export const getOgcTileMatrixSetsTileMatrixSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tile_matrix_set_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TileMatrixSetSchema),
})

export const getSdfSpriteSourceIdsJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String })),
})

export const getSdfSpriteSourceIdsPngHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String })),
})

export const getSpriteSourceIdsJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String })),
})

export const getSpriteSourceIdsPngHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String })),
})

export const getStyleStyleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })),
})

export const getStyleStyleIdZXYFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      style_id: Schema.String,
      z: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
        description: 'Image format requested in the URL.',
      }),
    }),
  ),
})

export const getStyleStyleIdStaticCameraSizeFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      style_id: Schema.String,
      camera: Schema.String,
      size: Schema.String,
      format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
        description: 'Image format requested in the URL.',
      }),
    }),
  ),
})

export const postStyleStyleIdStaticCameraSizeFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      style_id: Schema.String,
      camera: Schema.String,
      size: Schema.String,
      format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
        description: 'Image format requested in the URL.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(StaticStyleOverlaySchema),
})
