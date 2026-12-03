import { t, type UnwrapSchema } from 'elysia'

export const BusinessAccessModel = {
  brandAccountsCreateParams: t.Object({
    business_hierarchy_id: t.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
  }),
  brandAccountsUpdateParams: t.Object({
    brand_account_id: t.String(),
    business_hierarchy_id: t.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
  }),
  rmnBusinessRelationshipInvitesProcessActionParams: t.Object({
    business_relationship_invite_id: t.String({ pattern: '^\\d+$', maxLength: 20 }),
  }),
} as const

export type BusinessAccessModel = {
  [k in keyof typeof BusinessAccessModel]: UnwrapSchema<(typeof BusinessAccessModel)[k]>
}
