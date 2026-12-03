import { t, type UnwrapSchema } from 'elysia'

export const OgcModel = {
  getCollectionParams: t.Object({ collection_id: t.String() }),
  ogcCollectionGetMapParams: t.Object({ collection_id: t.String() }),
  ogcCollectionGetMapQuery: t.Object({
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    bbox: t.Optional(t.Union([t.String(), t.Null()])),
    'bbox-crs': t.Optional(t.Union([t.String(), t.Null()])),
    center: t.Optional(t.Union([t.String(), t.Null()])),
    'center-crs': t.Optional(t.Union([t.String(), t.Null()])),
    'scale-denominator': t.Optional(
      t
        .Transform(
          t.Union([t.Literal('null'), t.Union([t.Number({ format: 'double' }), t.Null()])]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  ogcCollectionVectorGetTileSetsListParams: t.Object({ collection_id: t.String() }),
  ogcCollectionVectorGetTileSetParams: t.Object({
    collection_id: t.String(),
    tile_matrix_set_id: t.String(),
  }),
  ogcCollectionVectorGetTileParams: t.Object({
    collection_id: t.String(),
    tile_matrix_set_id: t.String(),
    tile_matrix: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    tile_row: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    tile_col: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  }),
  ogcDatasetGetMapQuery: t.Object({
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    bbox: t.Optional(t.Union([t.String(), t.Null()])),
    'bbox-crs': t.Optional(t.Union([t.String(), t.Null()])),
    center: t.Optional(t.Union([t.String(), t.Null()])),
    'center-crs': t.Optional(t.Union([t.String(), t.Null()])),
    'scale-denominator': t.Optional(
      t
        .Transform(
          t.Union([t.Literal('null'), t.Union([t.Number({ format: 'double' }), t.Null()])]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    collections: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  ogcDatasetMapGetTileSetParams: t.Object({ tile_matrix_set_id: t.String() }),
  ogcDatasetMapGetTileParams: t.Object({
    tile_matrix_set_id: t.String(),
    tile_matrix: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    tile_row: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    tile_col: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  }),
  ogcDatasetGetStyleParams: t.Object({ style_id: t.String() }),
  ogcDatasetStyleGetMapParams: t.Object({ style_id: t.String() }),
  ogcDatasetStyleGetMapQuery: t.Object({
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    bbox: t.Optional(t.Union([t.String(), t.Null()])),
    'bbox-crs': t.Optional(t.Union([t.String(), t.Null()])),
    center: t.Optional(t.Union([t.String(), t.Null()])),
    'center-crs': t.Optional(t.Union([t.String(), t.Null()])),
    'scale-denominator': t.Optional(
      t
        .Transform(
          t.Union([t.Literal('null'), t.Union([t.Number({ format: 'double' }), t.Null()])]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  ogcDatasetStyleMapGetTileSetsListParams: t.Object({ style_id: t.String() }),
  ogcDatasetStyleMapGetTileSetParams: t.Object({
    style_id: t.String(),
    tile_matrix_set_id: t.String(),
  }),
  ogcDatasetStyleMapGetTileParams: t.Object({
    style_id: t.String(),
    tile_matrix_set_id: t.String(),
    tile_matrix: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    tile_row: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    tile_col: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  }),
  getTileMatrixSetParams: t.Object({ tile_matrix_set_id: t.String() }),
} as const

export type OgcModel = { [k in keyof typeof OgcModel]: UnwrapSchema<(typeof OgcModel)[k]> }
