import * as z from 'zod'

export const FontFormatSchema = z
  .enum(['otf', 'ttf', 'ttc'])
  .meta({
    description:
      'Source font file container format.\n\nThe string serialization (serde and `strum`) is the lowercase file\nextension, so [`FontFormat::VARIANTS`] doubles as the list of recognised\nfont extensions and [`str::parse`] maps an extension back to a variant.',
  })
  .meta({ ref: 'FontFormat' })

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
  .meta({ ref: 'RenderingSettings' })

export type RenderingSettings = z.infer<typeof RenderingSettingsSchema>

export const StyleKindSchema = z
  .enum(['vector', 'raster', 'hybrid'])
  .meta({ description: 'What kind of layers a `MapLibre` style draws.' })
  .meta({ ref: 'StyleKind' })

export type StyleKind = z.infer<typeof StyleKindSchema>

export const CatalogSchema = z
  .object({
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
            .meta({
              description: 'Font style (e.g., "Bold", "Italic").\n\nNone for regular style.',
            })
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
  .meta({ ref: 'Catalog' })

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
  .meta({ ref: 'SpatialExtent' })

export type SpatialExtent = z.infer<typeof SpatialExtentSchema>

export const ExtentSchema = z
  .object({ spatial: SpatialExtentSchema })
  .meta({ description: "Where a collection's or the dataset's data lies." })
  .meta({ ref: 'Extent' })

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
  .meta({ ref: 'Link' })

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
  .meta({ ref: 'Collection' })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionsSchema = z
  .object({ collections: z.array(CollectionSchema), links: z.array(LinkSchema) })
  .meta({ description: 'The collections the OGC API serves.' })
  .meta({ ref: 'Collections' })

export type Collections = z.infer<typeof CollectionsSchema>

export const ConformanceSchema = z
  .object({ conformsTo: z.array(z.string()) })
  .meta({ description: 'The conformance declaration of the OGC API.' })
  .meta({ ref: 'Conformance' })

export type Conformance = z.infer<typeof ConformanceSchema>

export const DataTypeSchema = z
  .enum(['map', 'vector'])
  .meta({ description: "What a source's tiles hold, in the terms of OGC API - Tiles." })
  .meta({ ref: 'DataType' })

export type DataType = z.infer<typeof DataTypeSchema>

export const FeatureCollectionTagSchema = z
  .literal('FeatureCollection')
  .meta({
    description:
      '`"FeatureCollection"` discriminator for the top-level body. A unit enum so\nany other `type` (a bare `Feature`, `Geometry`, or garbage) fails to\ndeserialize with a clear serde error.',
  })
  .meta({ ref: 'FeatureCollectionTag' })

export type FeatureCollectionTag = z.infer<typeof FeatureCollectionTagSchema>

export const FeatureTagSchema = z
  .literal('Feature')
  .meta({ description: '`"Feature"` discriminator for each member of the collection.' })
  .meta({ ref: 'FeatureTag' })

export type FeatureTag = z.infer<typeof FeatureTagSchema>

export const LandingPageSchema = z
  .object({
    description: z.string(),
    extent: ExtentSchema.meta({ description: 'Where the data of all collections lies.' }),
    links: z.array(LinkSchema),
    title: z.string(),
  })
  .meta({ description: 'The entry point of the OGC API.' })
  .meta({ ref: 'LandingPage' })

export type LandingPage = z.infer<typeof LandingPageSchema>

export const LayerSchema = z
  .object({
    dataType: DataTypeSchema,
    id: z.string(),
    maxTileMatrix: z.string().nullable().exactOptional(),
    minTileMatrix: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'A layer of a vector tileset.' })
  .meta({ ref: 'Layer' })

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
  .meta({ ref: 'StaticOverlayProperties' })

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
  .meta({ ref: 'StaticOverlayFeature' })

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
  .meta({ ref: 'StaticStyleOverlay' })

export type StaticStyleOverlay = z.infer<typeof StaticStyleOverlaySchema>

export const StyleDescriptionSchema = z
  .object({
    id: z.string(),
    links: z.array(LinkSchema),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'A style in the list, linking to its stylesheets.' })
  .meta({ ref: 'StyleDescription' })

export type StyleDescription = z.infer<typeof StyleDescriptionSchema>

export const StylesSchema = z
  .object({ links: z.array(LinkSchema), styles: z.array(StyleDescriptionSchema) })
  .meta({ description: 'The styles the OGC API serves.' })
  .meta({ ref: 'Styles' })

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
  .meta({ ref: 'TileMatrix' })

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
  .meta({ ref: 'TileMatrixLimits' })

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
  .meta({ ref: 'TileMatrixSet' })

export type TileMatrixSet = z.infer<typeof TileMatrixSetSchema>

export const TileMatrixSetItemSchema = z
  .object({
    crs: z.string(),
    id: z.string(),
    links: z.array(LinkSchema),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'One tile matrix set in the list, linking to its definition.' })
  .meta({ ref: 'TileMatrixSetItem' })

export type TileMatrixSetItem = z.infer<typeof TileMatrixSetItemSchema>

export const TileMatrixSetsSchema = z
  .object({ tileMatrixSets: z.array(TileMatrixSetItemSchema) })
  .meta({ description: 'The tile matrix sets the OGC API serves.' })
  .meta({ ref: 'TileMatrixSets' })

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
  .meta({ ref: 'TileSet' })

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
  .meta({ ref: 'TileSetItem' })

export type TileSetItem = z.infer<typeof TileSetItemSchema>

export const TileSetsSchema = z
  .object({ links: z.array(LinkSchema), tilesets: z.array(TileSetItemSchema) })
  .meta({ description: 'The tilesets of a collection, map or style.' })
  .meta({ ref: 'TileSets' })

export type TileSets = z.infer<typeof TileSetsSchema>
