import { t, type UnwrapSchema } from 'elysia'
import {
  AssetMetadataBulkResponseDtoSchema,
  AssetMetadataResponseDtoSchema,
  AssetMetadataUpsertItemDtoSchema,
  AssetOcrResponseDtoSchema,
} from '../../components/schemas'

export const AssetsModel = {
  uploadAssetQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  uploadAssetHeaders: t.Object({ 'x-immich-checksum': t.Optional(t.String()) }),
  uploadAssetBody: t.Form({
    assetData: t.File({ description: 'Asset file data' }),
    duration: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Duration in milliseconds (for videos)',
      }),
    ),
    fileCreatedAt: t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'File creation date',
    }),
    fileModifiedAt: t.Date({
      example: '2024-01-01T00:00:00.000Z',
      description: 'File modification date',
    }),
    filename: t.Optional(t.String({ description: 'Filename' })),
    isFavorite: t.Optional(t.BooleanString({ description: 'Mark as favorite' })),
    livePhotoVideoId: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        description: 'Live photo video ID',
      }),
    ),
    metadata: t.Optional(
      t.ArrayQuery(AssetMetadataUpsertItemDtoSchema, { description: 'Asset metadata items' }),
    ),
    sidecarData: t.Optional(t.File({ description: 'Sidecar file data' })),
    visibility: t.Optional(
      t.UnionEnum(['archive', 'timeline', 'hidden', 'locked'], {
        description: 'Asset visibility',
        default: undefined,
      }),
    ),
  }),
  updateBulkAssetMetadataResponse200: t.Array(AssetMetadataBulkResponseDtoSchema),
  getAssetStatisticsQuery: t.Object({
    isFavorite: t.Optional(t.Boolean()),
    isTrashed: t.Optional(t.Boolean()),
    visibility: t.Optional(
      t.UnionEnum(['archive', 'timeline', 'hidden', 'locked'], {
        description: 'Asset visibility',
        default: undefined,
      }),
    ),
  }),
  getAssetInfoParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getAssetInfoQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  updateAssetParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getAssetEditsParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  editAssetParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  removeAssetEditsParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getAssetMetadataParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getAssetMetadataResponse200: t.Array(AssetMetadataResponseDtoSchema),
  updateAssetMetadataParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  updateAssetMetadataResponse200: t.Array(AssetMetadataResponseDtoSchema),
  getAssetMetadataByKeyParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    key: t.String(),
  }),
  deleteAssetMetadataParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    key: t.String(),
  }),
  getAssetOcrParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getAssetOcrResponse200: t.Array(AssetOcrResponseDtoSchema),
  downloadAssetParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  downloadAssetQuery: t.Object({
    edited: t.Optional(t.Boolean()),
    key: t.Optional(t.String()),
    slug: t.Optional(t.String()),
  }),
  viewAssetParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  viewAssetQuery: t.Object({
    edited: t.Optional(t.Boolean()),
    key: t.Optional(t.String()),
    size: t.Optional(
      t.UnionEnum(['fullsize', 'preview', 'thumbnail'], {
        description: 'Asset media size',
        default: undefined,
      }),
    ),
    slug: t.Optional(t.String()),
  }),
  playAssetVideoParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  playAssetVideoQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  getMainPlaylistParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getMainPlaylistQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  endSessionParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    sessionId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  endSessionQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  getMediaPlaylistParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    sessionId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    variantIndex: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
  getMediaPlaylistQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  getMediaPlaylistHeaders: t.Object({ 'x-immich-hls-pos': t.Optional(t.Number({ minimum: 0 })) }),
  getSegmentParams: t.Object({
    filename: t.String({ pattern: '^(init\\.mp4|seg_\\d+\\.m4s)$' }),
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    sessionId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    variantIndex: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
  getSegmentQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  getSegmentHeaders: t.Object({
    'x-immich-hls-msn': t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
} as const

export type AssetsModel = { [k in keyof typeof AssetsModel]: UnwrapSchema<(typeof AssetsModel)[k]> }
