import { t, type UnwrapSchema } from 'elysia'

export const PoliciesModel = {
  list_policiesQuery: t.Object({ detail: t.Optional(t.Boolean()) }),
  list_policiesHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  add_policyHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  get_policyParams: t.Object({ policyId: t.String() }),
  get_policyQuery: t.Object({ detail: t.Optional(t.Boolean()) }),
  get_policyHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  update_policyParams: t.Object({ policyId: t.String() }),
  update_policyQuery: t.Object({ active: t.Optional(t.Boolean()) }),
  update_policyHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  delete_policyParams: t.Object({ policyId: t.String() }),
  delete_policyHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
} as const

export type PoliciesModel = {
  [k in keyof typeof PoliciesModel]: UnwrapSchema<(typeof PoliciesModel)[k]>
}
