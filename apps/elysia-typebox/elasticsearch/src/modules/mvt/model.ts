import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalSearchTypesTrackHitsSchema,
  GlobalSearchMvtTypesGridAggregationTypeSchema,
  GlobalSearchMvtTypesGridTypeSchema,
  TypesFieldsSchema,
  TypesSortSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslQueryContainerSchema,
} from '../../components/schemas'

export const MvtModel = {
  searchMvt1Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())]),
    field: t.String({
      description:
        "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
    }),
    zoom: t.Number(),
    x: t.Number(),
    y: t.Number(),
  }),
  searchMvt1Query: t.Object({
    exact_bounds: t.Optional(t.Boolean({ default: false })),
    extent: t.Optional(t.Number({ default: 4096 })),
    grid_agg: t.Optional(t.UnionEnum(['geotile', 'geohex'], { default: undefined })),
    grid_precision: t.Optional(t.Number({ default: 8 })),
    grid_type: t.Optional(t.UnionEnum(['grid', 'point', 'centroid'], { default: undefined })),
    size: t.Optional(t.Number({ default: 10000 })),
    track_total_hits: t.Optional(
      t.Union([t.Boolean(), t.Number()], {
        description:
          'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
      }),
    ),
    with_labels: t.Optional(t.Boolean({ default: false })),
  }),
  searchMvt1Body: t.Object({
    aggs: t.Optional(
      t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
        description:
          "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
      }),
    ),
    buffer: t.Optional(
      t.Number({
        description:
          'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
        default: 5,
      }),
    ),
    exact_bounds: t.Optional(
      t.Boolean({
        description:
          "If `false`, the meta layer's feature is the bounding box of the tile.\nIf `true`, the meta layer's feature is a bounding box resulting from a\n`geo_bounds` aggregation. The aggregation runs on <field> values that intersect\nthe `<zoom>/<x>/<y>` tile with `wrap_longitude` set to `false`. The resulting\nbounding box may be larger than the vector tile.",
        default: false,
      }),
    ),
    extent: t.Optional(
      t.Number({
        description:
          'The size, in pixels, of a side of the tile. Vector tiles are square with equal sides.',
        default: 4096,
      }),
    ),
    fields: t.Optional(TypesFieldsSchema),
    grid_agg: t.Optional(GlobalSearchMvtTypesGridAggregationTypeSchema),
    grid_precision: t.Optional(
      t.Number({
        description:
          "Additional zoom levels available through the aggs layer. For example, if `<zoom>` is `7`\nand `grid_precision` is `8`, you can zoom in up to level 15. Accepts 0-8. If 0, results\ndon't include the aggs layer.",
        default: 8,
      }),
    ),
    grid_type: t.Optional(GlobalSearchMvtTypesGridTypeSchema),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    size: t.Optional(
      t.Number({
        description:
          "The maximum number of features to return in the hits layer. Accepts 0-10000.\nIf 0, results don't include the hits layer.",
        default: 10000,
      }),
    ),
    sort: t.Optional(TypesSortSchema),
    track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
    with_labels: t.Optional(
      t.Boolean({
        description:
          'If `true`, the hits and aggs layers will contain additional point features representing\nsuggested label positions for the original features.\n\n* `Point` and `MultiPoint` features will have one of the points selected.\n* `Polygon` and `MultiPolygon` features will have a single point generated, either the centroid, if it is within the polygon, or another point within the polygon selected from the sorted triangle-tree.\n* `LineString` features will likewise provide a roughly central point selected from the triangle-tree.\n* The aggregation results will provide one central point for each aggregation bucket.\n\nAll attributes from the original features will also be copied to the new label features.\nIn addition, the new features will be distinguishable using the tag `_mvt_label_position`.',
      }),
    ),
  }),
  searchMvtParams: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())]),
    field: t.String({
      description:
        "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
    }),
    zoom: t.Number(),
    x: t.Number(),
    y: t.Number(),
  }),
  searchMvtQuery: t.Object({
    exact_bounds: t.Optional(t.Boolean({ default: false })),
    extent: t.Optional(t.Number({ default: 4096 })),
    grid_agg: t.Optional(t.UnionEnum(['geotile', 'geohex'], { default: undefined })),
    grid_precision: t.Optional(t.Number({ default: 8 })),
    grid_type: t.Optional(t.UnionEnum(['grid', 'point', 'centroid'], { default: undefined })),
    size: t.Optional(t.Number({ default: 10000 })),
    track_total_hits: t.Optional(
      t.Union([t.Boolean(), t.Number()], {
        description:
          'Number of hits matching the query to count accurately. If true, the exact\nnumber of hits is returned at the cost of some performance. If false, the\nresponse does not include the total number of hits matching the query.\nDefaults to 10,000 hits.',
      }),
    ),
    with_labels: t.Optional(t.Boolean({ default: false })),
  }),
  searchMvtBody: t.Object({
    aggs: t.Optional(
      t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
        description:
          "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
      }),
    ),
    buffer: t.Optional(
      t.Number({
        description:
          'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
        default: 5,
      }),
    ),
    exact_bounds: t.Optional(
      t.Boolean({
        description:
          "If `false`, the meta layer's feature is the bounding box of the tile.\nIf `true`, the meta layer's feature is a bounding box resulting from a\n`geo_bounds` aggregation. The aggregation runs on <field> values that intersect\nthe `<zoom>/<x>/<y>` tile with `wrap_longitude` set to `false`. The resulting\nbounding box may be larger than the vector tile.",
        default: false,
      }),
    ),
    extent: t.Optional(
      t.Number({
        description:
          'The size, in pixels, of a side of the tile. Vector tiles are square with equal sides.',
        default: 4096,
      }),
    ),
    fields: t.Optional(TypesFieldsSchema),
    grid_agg: t.Optional(GlobalSearchMvtTypesGridAggregationTypeSchema),
    grid_precision: t.Optional(
      t.Number({
        description:
          "Additional zoom levels available through the aggs layer. For example, if `<zoom>` is `7`\nand `grid_precision` is `8`, you can zoom in up to level 15. Accepts 0-8. If 0, results\ndon't include the aggs layer.",
        default: 8,
      }),
    ),
    grid_type: t.Optional(GlobalSearchMvtTypesGridTypeSchema),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    size: t.Optional(
      t.Number({
        description:
          "The maximum number of features to return in the hits layer. Accepts 0-10000.\nIf 0, results don't include the hits layer.",
        default: 10000,
      }),
    ),
    sort: t.Optional(TypesSortSchema),
    track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
    with_labels: t.Optional(
      t.Boolean({
        description:
          'If `true`, the hits and aggs layers will contain additional point features representing\nsuggested label positions for the original features.\n\n* `Point` and `MultiPoint` features will have one of the points selected.\n* `Polygon` and `MultiPolygon` features will have a single point generated, either the centroid, if it is within the polygon, or another point within the polygon selected from the sorted triangle-tree.\n* `LineString` features will likewise provide a roughly central point selected from the triangle-tree.\n* The aggregation results will provide one central point for each aggregation bucket.\n\nAll attributes from the original features will also be copied to the new label features.\nIn addition, the new features will be distinguishable using the tag `_mvt_label_position`.',
      }),
    ),
  }),
} as const

export type MvtModel = { [k in keyof typeof MvtModel]: UnwrapSchema<(typeof MvtModel)[k]> }
