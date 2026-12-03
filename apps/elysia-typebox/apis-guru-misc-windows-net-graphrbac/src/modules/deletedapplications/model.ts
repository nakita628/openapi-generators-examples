import { t, type UnwrapSchema } from 'elysia'

export const DeletedapplicationsModel = {
  DeletedApplications_ListParams: t.Object({ tenantID: t.String() }),
  DeletedApplications_ListQuery: t.Object({
    $filter: t.Optional(t.String()),
    'api-version': t.String(),
  }),
  DeletedApplications_HardDeleteParams: t.Object({
    applicationObjectId: t.String(),
    tenantID: t.String(),
  }),
  DeletedApplications_HardDeleteQuery: t.Object({ 'api-version': t.String() }),
  DeletedApplications_RestoreParams: t.Object({
    applicationObjectId: t.String(),
    tenantID: t.String(),
  }),
  DeletedApplications_RestoreQuery: t.Object({ 'api-version': t.String() }),
} as const

export type DeletedapplicationsModel = {
  [k in keyof typeof DeletedapplicationsModel]: UnwrapSchema<(typeof DeletedapplicationsModel)[k]>
}
