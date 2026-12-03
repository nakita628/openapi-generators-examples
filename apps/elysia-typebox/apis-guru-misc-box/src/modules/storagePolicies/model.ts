import { t, type UnwrapSchema } from 'elysia'

export const StoragePoliciesModel = {
  get_storage_policiesQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_storage_policies_idParams: t.Object({ storage_policy_id: t.String() }),
} as const

export type StoragePoliciesModel = {
  [k in keyof typeof StoragePoliciesModel]: UnwrapSchema<(typeof StoragePoliciesModel)[k]>
}
