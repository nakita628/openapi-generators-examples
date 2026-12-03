import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FontFormatSchema = z
  .enum(['otf', 'ttf', 'ttc'])
  .meta({
    description:
      'Source font file container format.\n\nThe string serialization (serde and `strum`) is the lowercase file\nextension, so [`FontFormat::VARIANTS`] doubles as the list of recognised\nfont extensions and [`str::parse`] maps an extension back to a variant.',
  })

export type FontFormat = z.infer<typeof FontFormatSchema>

export const RenderingSettingsSchema = z
  .object({
    max_static_height: z
      .int32()
      .min(0)
      .meta({ description: 'Largest height of a static image in pixels, before the pixel ratio.' }),
    max_static_width: z
      .int32()
      .min(0)
      .meta({ description: 'Largest width of a static image in pixels, before the pixel ratio.' }),
    pixel_ratios: z
      .array(z.int32().min(0))
      .meta({
        description: 'The `@{n}x` pixel ratios rendered tiles and static images are served at.',
      }),
    tile_size: z
      .int32()
      .min(0)
      .meta({
        description: 'Width and height of a rendered XYZ tile in pixels, before the pixel ratio.',
      }),
  })
  .meta({ description: 'Limits of the rendered tile and static image endpoints.' })

export type RenderingSettings = z.infer<typeof RenderingSettingsSchema>

export const StyleKindSchema = z
  .enum(['vector', 'raster', 'hybrid'])
  .meta({ description: 'What kind of layers a `MapLibre` style draws.' })

export type StyleKind = z.infer<typeof StyleKindSchema>

export const CatalogSchema = z.object({
  fonts: z.record(
    z.string(),
    z
      .object({
        end: z.int().min(0).meta({ description: 'Last Unicode codepoint available.' }),
        family: z.string().meta({ description: 'Font family name (e.g., "Arial").' }),
        format: z
          .xor([
            FontFormatSchema.meta({ description: 'Source font file container format.' }),
            z.null(),
          ])
          .exactOptional(),
        glyphs: z.int32().min(0).meta({ description: 'Total number of glyphs in this font.' }),
        last_modified_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: "Timestamp of the source font file's last modification." })
          .exactOptional(),
        start: z.int().min(0).meta({ description: 'First Unicode codepoint available.' }),
        style: z
          .string()
          .nullable()
          .meta({ description: 'Font style (e.g., "Bold", "Italic").\n\nNone for regular style.' })
          .exactOptional(),
      })
      .meta({
        description: 'Font metadata including family, style, glyph count, and Unicode range.',
      }),
  ),
  settings: z
    .object({
      metrics: z
        .boolean()
        .meta({ description: 'Whether Prometheus metrics are served at `/_/metrics`.' }),
      ogc_api: z.boolean().meta({ description: 'Whether the OGC API is served under `/ogc`.' }),
      purge_cache: z
        .boolean()
        .meta({
          description: "Whether `DELETE /cache/{source_id}` drops a source's cached tiles.",
        }),
      rendering: z.xor([
        RenderingSettingsSchema.meta({
          description:
            'Limits of the rendered tile and static image endpoints, or `null` when this server does not render.',
        }),
        z.null(),
      ]),
    })
    .meta({
      description: 'Optional server features, so a client offers only what this server serves.',
    }),
  sprites: z.record(
    z.string(),
    z
      .object({
        images: z.array(z.string()).meta({ description: 'Available sprite image names.' }),
        last_modified_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: "Timestamp of the spritesheet's last modification." })
          .exactOptional(),
        size_in_bytes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Total size of the spritesheet in bytes.' })
          .exactOptional(),
      })
      .meta({ description: 'Sprite source metadata.' }),
  ),
  styles: z.record(
    z.string(),
    z
      .object({
        colors: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Distinct colors referenced by the style, for preview swatches.' })
          .exactOptional(),
        last_modified_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: "Timestamp of the style file's last modification." })
          .exactOptional(),
        layer_count: z
          .int32()
          .min(0)
          .nullable()
          .meta({ description: 'Number of layers declared in the style JSON.' })
          .exactOptional(),
        path: z.string().meta({ description: 'Path to the style JSON file.' }),
        type: z
          .xor([
            StyleKindSchema.meta({ description: 'What kind of layers the style draws.' }),
            z.null(),
          ])
          .exactOptional(),
        version_hash: z
          .string()
          .nullable()
          .meta({ description: 'Hash identifying the current style revision.' })
          .exactOptional(),
      })
      .meta({ description: 'Style metadata.' }),
  ),
  tiles: z.record(
    z.string(),
    z
      .object({
        attribution: z
          .string()
          .nullable()
          .meta({ description: 'Attribution text for the data source' })
          .exactOptional(),
        content_encoding: z
          .string()
          .nullable()
          .meta({ description: 'Optional content encoding (e.g., "gzip", "deflate")' })
          .exactOptional(),
        content_type: z
          .string()
          .meta({
            description:
              'MIME type for the tile data (e.g., "application/x-protobuf", "image/png")',
          }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Description of the tile source content' })
          .exactOptional(),
        last_modified_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: "Timestamp of the underlying source's last modification." })
          .exactOptional(),
        layer_count: z
          .int32()
          .min(0)
          .nullable()
          .meta({ description: 'Number of vector layers declared by this source.' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'Human-readable name for the tile source' })
          .exactOptional(),
        tile_grid: z
          .string()
          .nullable()
          .meta({
            description:
              'Tile grid the source is served in, when it is not the default Web Mercator grid',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Metadata for a tile source in the catalog.\n\nContains information needed to properly serve tiles from a source,\nincluding HTTP headers and human-readable metadata.',
      }),
  ),
})

export type Catalog = z.infer<typeof CatalogSchema>

export const SpatialExtentSchema = z
  .object({
    bbox: z.array(z.array(z.number())),
    crs: z.string(),
    storageCrsBbox: z
      .array(z.array(z.number()))
      .nullable()
      .meta({ description: "`bbox` in the CRS of the collection's grid, in its axis order." })
      .exactOptional(),
  })
  .meta({
    description:
      "The bounding box of a collection or the dataset, in longitude and latitude and in the CRS of a collection's grid.",
  })

export type SpatialExtent = z.infer<typeof SpatialExtentSchema>

export const ExtentSchema = z
  .object({ spatial: SpatialExtentSchema })
  .meta({ description: "Where a collection's or the dataset's data lies." })

export type Extent = z.infer<typeof ExtentSchema>

export const LinkSchema = z
  .object({
    href: z.string(),
    rel: z.string(),
    templated: z
      .boolean()
      .meta({ description: 'Whether `href` is a URI template.' })
      .exactOptional(),
    title: z.string(),
    type: z.string(),
  })
  .meta({ description: 'A link from one OGC API resource to another.' })

export type Link = z.infer<typeof LinkSchema>

export const CollectionSchema = z
  .object({
    crs: z
      .array(z.string())
      .meta({ description: 'The CRSs the collection is served in, only the CRS of its grid.' }),
    description: z.string().nullable().exactOptional(),
    extent: ExtentSchema,
    id: z.string(),
    links: z.array(LinkSchema),
    storageCrs: z.string().meta({ description: "The CRS of the collection's grid." }),
    title: z.string(),
  })
  .meta({ description: 'A tile source as an OGC API collection.' })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionsSchema = z
  .object({ collections: z.array(CollectionSchema), links: z.array(LinkSchema) })
  .meta({ description: 'The collections the OGC API serves.' })

export type Collections = z.infer<typeof CollectionsSchema>

export const ConformanceSchema = z
  .object({ conformsTo: z.array(z.string()) })
  .meta({ description: 'The conformance declaration of the OGC API.' })

export type Conformance = z.infer<typeof ConformanceSchema>

export const DataTypeSchema = z
  .enum(['map', 'vector'])
  .meta({ description: "What a source's tiles hold, in the terms of OGC API - Tiles." })

export type DataType = z.infer<typeof DataTypeSchema>

export const FeatureCollectionTagSchema = z
  .literal('FeatureCollection')
  .meta({
    description:
      '`"FeatureCollection"` discriminator for the top-level body. A unit enum so\nany other `type` (a bare `Feature`, `Geometry`, or garbage) fails to\ndeserialize with a clear serde error.',
  })

export type FeatureCollectionTag = z.infer<typeof FeatureCollectionTagSchema>

export const FeatureTagSchema = z
  .literal('Feature')
  .meta({ description: '`"Feature"` discriminator for each member of the collection.' })

export type FeatureTag = z.infer<typeof FeatureTagSchema>

export const LandingPageSchema = z
  .object({
    description: z.string(),
    extent: ExtentSchema.meta({ description: 'Where the data of all collections lies.' }),
    links: z.array(LinkSchema),
    title: z.string(),
  })
  .meta({ description: 'The entry point of the OGC API.' })

export type LandingPage = z.infer<typeof LandingPageSchema>

export const LayerSchema = z
  .object({
    dataType: DataTypeSchema,
    id: z.string(),
    maxTileMatrix: z.string().nullable().exactOptional(),
    minTileMatrix: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'A layer of a vector tileset.' })

export type Layer = z.infer<typeof LayerSchema>

export const StaticOverlayPropertiesSchema = z
  .object({
    'circle-color': z
      .string()
      .nullable()
      .meta({ description: 'CSS color for `Point` geometries.', examples: ['#285DAA'] })
      .exactOptional(),
    'circle-opacity': z.float32().nullable().exactOptional(),
    'circle-radius': z
      .float32()
      .nullable()
      .meta({ description: 'Radius in pixels at the rendered scale.', examples: [8] })
      .exactOptional(),
    'circle-stroke-color': z.string().nullable().exactOptional(),
    'circle-stroke-opacity': z.float32().nullable().exactOptional(),
    'circle-stroke-width': z.float32().nullable().exactOptional(),
    'fill-color': z
      .string()
      .nullable()
      .meta({ description: 'CSS color for `Polygon` fills.', examples: ['#95BEFA'] })
      .exactOptional(),
    'fill-opacity': z.float32().nullable().exactOptional(),
    'fill-outline-color': z.string().nullable().exactOptional(),
    'line-cap': z
      .string()
      .nullable()
      .meta({ description: 'One of `butt`, `round`, `square`.', examples: ['round'] })
      .exactOptional(),
    'line-color': z
      .string()
      .nullable()
      .meta({
        description: 'CSS color for `LineString` geometries (and `Polygon` outlines).',
        examples: ['#285DAA'],
      })
      .exactOptional(),
    'line-join': z
      .string()
      .nullable()
      .meta({ description: 'One of `miter`, `bevel`, `round`.', examples: ['round'] })
      .exactOptional(),
    'line-opacity': z.float32().nullable().exactOptional(),
    'line-width': z
      .float32()
      .nullable()
      .meta({ description: 'Line width in pixels at the rendered scale.', examples: [2] })
      .exactOptional(),
  })
  .meta({
    description:
      "Wire shape of a feature's `properties`, keyed by canonical `MapLibre`\npaint/layout names. Colors arrive as strings and are parsed in [`TryFrom`];\nenums and numbers are validated by serde. Unknown keys (`id`, `name`,\n`title`, …) are ignored.",
  })

export type StaticOverlayProperties = z.infer<typeof StaticOverlayPropertiesSchema>

export const StaticOverlayFeatureSchema = z
  .object({
    geometry: z
      .any()
      .meta({
        description:
          '`GeoJSON` geometry. `Point`/`MultiPoint` -> circle layer;\n`LineString`/`MultiLineString` -> line layer;\n`Polygon`/`MultiPolygon` -> fill (and optionally outline-line) layer.\n`GeometryCollection` and `null` are silently skipped.',
      })
      .exactOptional(),
    properties: z
      .xor([
        StaticOverlayPropertiesSchema.meta({
          description: 'Styling for this feature. All fields optional; unknown fields ignored.',
        }),
        z.null(),
      ])
      .exactOptional(),
    type: FeatureTagSchema.meta({
      description: '`GeoJSON` type discriminator. Must be `"Feature"`.',
    }),
  })
  .meta({
    description:
      'Wire shape of one `GeoJSON` `Feature`. A `null`/missing geometry is kept as\n`None` and skipped at apply time.',
  })

export type StaticOverlayFeature = z.infer<typeof StaticOverlayFeatureSchema>

export const StaticStyleOverlaySchema = z
  .object({
    features: z
      .array(StaticOverlayFeatureSchema)
      .meta({ description: 'Features to overlay on the rendered base map, in draw order.' }),
    type: FeatureCollectionTagSchema.meta({
      description: '`GeoJSON` type discriminator. Must be `"FeatureCollection"`.',
    }),
  })
  .meta({
    description:
      'Wire shape of the top-level body: a `GeoJSON` `FeatureCollection`. Doubles as\nthe `OpenAPI` request-body schema.',
  })

export type StaticStyleOverlay = z.infer<typeof StaticStyleOverlaySchema>

export const StyleDescriptionSchema = z
  .object({
    id: z.string(),
    links: z.array(LinkSchema),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'A style in the list, linking to its stylesheets.' })

export type StyleDescription = z.infer<typeof StyleDescriptionSchema>

export const StylesSchema = z
  .object({ links: z.array(LinkSchema), styles: z.array(StyleDescriptionSchema) })
  .meta({ description: 'The styles the OGC API serves.' })

export type Styles = z.infer<typeof StylesSchema>

export const TileMatrixSchema = z
  .object({
    cellSize: z.number(),
    id: z.string(),
    matrixHeight: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n)),
    matrixWidth: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n)),
    pointOfOrigin: z.array(z.number()),
    scaleDenominator: z.number(),
    tileHeight: z.int32().min(0),
    tileWidth: z.int32().min(0),
  })
  .meta({ description: 'One zoom level of a tile matrix set.' })

export type TileMatrix = z.infer<typeof TileMatrixSchema>

export const TileMatrixLimitsSchema = z
  .object({
    maxTileCol: z.int32().min(0),
    maxTileRow: z.int32().min(0),
    minTileCol: z.int32().min(0),
    minTileRow: z.int32().min(0),
    tileMatrix: z.string(),
  })
  .meta({ description: 'The tiles of one zoom that hold data.' })

export type TileMatrixLimits = z.infer<typeof TileMatrixLimitsSchema>

export const TileMatrixSetSchema = z
  .object({
    crs: z.string(),
    id: z.string(),
    orderedAxes: z.array(z.string()),
    tileMatrices: z.array(TileMatrixSchema),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({
    description:
      'A tile matrix set in the JSON encoding of OGC Two Dimensional Tile Matrix Set 2.0.',
  })

export type TileMatrixSet = z.infer<typeof TileMatrixSetSchema>

export const TileMatrixSetItemSchema = z
  .object({
    crs: z.string(),
    id: z.string(),
    links: z.array(LinkSchema),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'One tile matrix set in the list, linking to its definition.' })

export type TileMatrixSetItem = z.infer<typeof TileMatrixSetItemSchema>

export const TileMatrixSetsSchema = z
  .object({ tileMatrixSets: z.array(TileMatrixSetItemSchema) })
  .meta({ description: 'The tile matrix sets the OGC API serves.' })

export type TileMatrixSets = z.infer<typeof TileMatrixSetsSchema>

export const TileSetSchema = z
  .object({
    crs: z.string(),
    dataType: DataTypeSchema,
    layers: z.array(LayerSchema).exactOptional(),
    links: z.array(LinkSchema),
    tileMatrixSetLimits: z.array(TileMatrixLimitsSchema),
    tileMatrixSetURI: z.string().nullable().exactOptional(),
    title: z.string(),
  })
  .meta({ description: 'The metadata of a tileset.' })

export type TileSet = z.infer<typeof TileSetSchema>

export const TileSetItemSchema = z
  .object({
    crs: z.string(),
    dataType: DataTypeSchema,
    links: z.array(LinkSchema),
    tileMatrixSetURI: z.string().nullable().exactOptional(),
    title: z.string(),
  })
  .meta({ description: 'A tileset in a list, linking to its metadata.' })

export type TileSetItem = z.infer<typeof TileSetItemSchema>

export const TileSetsSchema = z
  .object({ links: z.array(LinkSchema), tilesets: z.array(TileSetItemSchema) })
  .meta({ description: 'The tilesets of a collection, map or style.' })

export type TileSets = z.infer<typeof TileSetsSchema>

export const getSourceIdsHandler = defineHandler({ param: z.object({ source_ids: z.string() }) })

export const getSourceIdsZXYHandler = defineHandler({
  param: z.object({
    source_ids: z.string(),
    z: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
    x: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
    y: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
  }),
})

export const deleteCacheSourceIdHandler = defineHandler({
  param: z.object({ source_id: z.string() }),
})

export const getCatalogHandler = defineHandler({ response: CatalogSchema })

export const getFontFontstackStartEndHandler = defineHandler({
  param: z.object({
    fontstack: z.string(),
    start: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
    end: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
  }),
})

export const getHealthHandler = defineHandler({})

export const getOgcHandler = defineHandler({ response: LandingPageSchema })

export const getOgcApiHandler = defineHandler({})

export const getOgcCollectionsHandler = defineHandler({ response: CollectionsSchema })

export const getOgcCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
  response: CollectionSchema,
})

export const getOgcCollectionsCollectionIdMapHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
  query: z.object({
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .nullable(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .nullable(),
      )
      .exactOptional(),
    bbox: z.string().nullable().exactOptional(),
    'bbox-crs': z.string().nullable().exactOptional(),
    center: z.string().nullable().exactOptional(),
    'center-crs': z.string().nullable().exactOptional(),
    'scale-denominator': z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
})

export const getOgcCollectionsCollectionIdTilesHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
  response: TileSetsSchema,
})

export const getOgcCollectionsCollectionIdTilesTileMatrixSetIdHandler = defineHandler({
  param: z.object({ collection_id: z.string(), tile_matrix_set_id: z.string() }),
  response: TileSetSchema,
})

export const getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColHandler =
  defineHandler({
    param: z.object({
      collection_id: z.string(),
      tile_matrix_set_id: z.string(),
      tile_matrix: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
      tile_row: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
      tile_col: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
    }),
  })

export const getOgcConformanceHandler = defineHandler({ response: ConformanceSchema })

export const getOgcMapHandler = defineHandler({
  query: z.object({
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .nullable(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .nullable(),
      )
      .exactOptional(),
    bbox: z.string().nullable().exactOptional(),
    'bbox-crs': z.string().nullable().exactOptional(),
    center: z.string().nullable().exactOptional(),
    'center-crs': z.string().nullable().exactOptional(),
    'scale-denominator': z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable(),
      )
      .exactOptional(),
    collections: z.string().nullable().exactOptional(),
  }),
})

export const getOgcMapTilesHandler = defineHandler({ response: TileSetsSchema })

export const getOgcMapTilesTileMatrixSetIdHandler = defineHandler({
  param: z.object({ tile_matrix_set_id: z.string() }),
  response: TileSetSchema,
})

export const getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColHandler = defineHandler({
  param: z.object({
    tile_matrix_set_id: z.string(),
    tile_matrix: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
    tile_row: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
    tile_col: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
  }),
})

export const getOgcStylesHandler = defineHandler({ response: StylesSchema })

export const getOgcStylesStyleIdHandler = defineHandler({
  param: z.object({ style_id: z.string() }),
})

export const getOgcStylesStyleIdMapHandler = defineHandler({
  param: z.object({ style_id: z.string() }),
  query: z.object({
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .nullable(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .nullable(),
      )
      .exactOptional(),
    bbox: z.string().nullable().exactOptional(),
    'bbox-crs': z.string().nullable().exactOptional(),
    center: z.string().nullable().exactOptional(),
    'center-crs': z.string().nullable().exactOptional(),
    'scale-denominator': z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
})

export const getOgcStylesStyleIdMapTilesHandler = defineHandler({
  param: z.object({ style_id: z.string() }),
  response: TileSetsSchema,
})

export const getOgcStylesStyleIdMapTilesTileMatrixSetIdHandler = defineHandler({
  param: z.object({ style_id: z.string(), tile_matrix_set_id: z.string() }),
  response: TileSetSchema,
})

export const getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColHandler =
  defineHandler({
    param: z.object({
      style_id: z.string(),
      tile_matrix_set_id: z.string(),
      tile_matrix: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
      tile_row: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
      tile_col: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
    }),
  })

export const getOgcTileMatrixSetsHandler = defineHandler({ response: TileMatrixSetsSchema })

export const getOgcTileMatrixSetsTileMatrixSetIdHandler = defineHandler({
  param: z.object({ tile_matrix_set_id: z.string() }),
  response: TileMatrixSetSchema,
})

export const getSdfSpriteSourceIdsJsonHandler = defineHandler({
  param: z.object({ source_ids: z.string() }),
})

export const getSdfSpriteSourceIdsPngHandler = defineHandler({
  param: z.object({ source_ids: z.string() }),
})

export const getSpriteSourceIdsJsonHandler = defineHandler({
  param: z.object({ source_ids: z.string() }),
})

export const getSpriteSourceIdsPngHandler = defineHandler({
  param: z.object({ source_ids: z.string() }),
})

export const getStyleStyleIdHandler = defineHandler({ param: z.object({ style_id: z.string() }) })

export const getStyleStyleIdZXYFormatHandler = defineHandler({
  param: z.object({
    style_id: z.string(),
    z: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
    x: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
    y: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
    format: z
      .enum(['png', 'jpg', 'webp'])
      .meta({ description: 'Image format requested in the URL.' }),
  }),
})

export const getStyleStyleIdStaticCameraSizeFormatHandler = defineHandler({
  param: z.object({
    style_id: z.string(),
    camera: z.string(),
    size: z.string(),
    format: z
      .enum(['png', 'jpg', 'webp'])
      .meta({ description: 'Image format requested in the URL.' }),
  }),
})

export const postStyleStyleIdStaticCameraSizeFormatHandler = defineHandler({
  param: z.object({
    style_id: z.string(),
    camera: z.string(),
    size: z.string(),
    format: z
      .enum(['png', 'jpg', 'webp'])
      .meta({ description: 'Image format requested in the URL.' }),
  }),
  json: StaticStyleOverlaySchema,
})
