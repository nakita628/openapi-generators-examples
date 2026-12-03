import { t, type UnwrapSchema } from 'elysia'
import { AssetFileResponseDtoSchema } from '../../components/schemas'

export const AssetFilesModel = {
  searchAssetFilesQuery: t.Object({
    assetId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
    isEdited: t.Optional(t.Boolean()),
    isProgressive: t.Optional(t.Boolean()),
    isTransparent: t.Optional(t.Boolean()),
    type: t.Optional(
      t.UnionEnum(['fullsize', 'preview', 'thumbnail', 'sidecar', 'encoded_video'], {
        description: 'Type of file',
        default: undefined,
      }),
    ),
  }),
  searchAssetFilesResponse200: t.Array(AssetFileResponseDtoSchema),
  getAssetFileParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  deleteAssetFileParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  downloadAssetFileParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
} as const

export type AssetFilesModel = {
  [k in keyof typeof AssetFilesModel]: UnwrapSchema<(typeof AssetFilesModel)[k]>
}
