import { t, type UnwrapSchema } from 'elysia'
import { AssetIdsResponseDtoSchema, SharedLinkResponseDtoSchema } from '../../components/schemas'

export const SharedLinksModel = {
  getAllSharedLinksQuery: t.Object({
    albumId: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
  }),
  getAllSharedLinksResponse200: t.Array(SharedLinkResponseDtoSchema),
  sharedLinkLoginQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  getMySharedLinkQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  getSharedLinkByIdParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  removeSharedLinkParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  updateSharedLinkParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  addSharedLinkAssetsParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  addSharedLinkAssetsResponse200: t.Array(AssetIdsResponseDtoSchema),
  removeSharedLinkAssetsParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  removeSharedLinkAssetsResponse200: t.Array(AssetIdsResponseDtoSchema),
} as const

export type SharedLinksModel = {
  [k in keyof typeof SharedLinksModel]: UnwrapSchema<(typeof SharedLinksModel)[k]>
}
