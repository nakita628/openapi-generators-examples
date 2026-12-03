import { t, type UnwrapSchema } from 'elysia'

export const NetworksModel = {
  getNetworksQuery: t.Object({
    'ids[]': t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    q: t.Optional(t.String()),
    ad_rep_account_id: t.Optional(t.String({ format: 'uuid' })),
    ad_deal_status: t.Optional(
      t.Array(
        t.UnionEnum(['active', 'inactive', 'pending_active', 'pending_inactive'], {
          default: undefined,
        }),
      ),
    ),
    sort: t.Optional(
      t.Array(t.UnionEnum(['created_at', 'name', 'updated_at'], { default: undefined }), {
        default: 'name',
      }),
    ),
  }),
  getNetworksByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type NetworksModel = {
  [k in keyof typeof NetworksModel]: UnwrapSchema<(typeof NetworksModel)[k]>
}
