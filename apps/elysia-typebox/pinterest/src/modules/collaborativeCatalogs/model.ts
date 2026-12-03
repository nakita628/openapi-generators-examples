import { t, type UnwrapSchema } from 'elysia'

export const CollaborativeCatalogsModel = {
  collaborativeCatalogsCreateQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
} as const

export type CollaborativeCatalogsModel = {
  [k in keyof typeof CollaborativeCatalogsModel]: UnwrapSchema<
    (typeof CollaborativeCatalogsModel)[k]
  >
}
