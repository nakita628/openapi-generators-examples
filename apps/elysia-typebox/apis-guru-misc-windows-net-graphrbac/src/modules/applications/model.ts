import { t, type UnwrapSchema } from 'elysia'

export const ApplicationsModel = {
  Applications_ListParams: t.Object({ tenantID: t.String() }),
  Applications_ListQuery: t.Object({ $filter: t.Optional(t.String()), 'api-version': t.String() }),
  Applications_CreateParams: t.Object({ tenantID: t.String() }),
  Applications_CreateQuery: t.Object({ 'api-version': t.String() }),
  Applications_GetParams: t.Object({ applicationObjectId: t.String(), tenantID: t.String() }),
  Applications_GetQuery: t.Object({ 'api-version': t.String() }),
  Applications_DeleteParams: t.Object({ applicationObjectId: t.String(), tenantID: t.String() }),
  Applications_DeleteQuery: t.Object({ 'api-version': t.String() }),
  Applications_PatchParams: t.Object({ applicationObjectId: t.String(), tenantID: t.String() }),
  Applications_PatchQuery: t.Object({ 'api-version': t.String() }),
  Applications_AddOwnerParams: t.Object({ applicationObjectId: t.String(), tenantID: t.String() }),
  Applications_AddOwnerQuery: t.Object({ 'api-version': t.String() }),
  Applications_RemoveOwnerParams: t.Object({
    applicationObjectId: t.String(),
    ownerObjectId: t.String(),
    tenantID: t.String(),
  }),
  Applications_RemoveOwnerQuery: t.Object({ 'api-version': t.String() }),
  Applications_ListKeyCredentialsParams: t.Object({
    applicationObjectId: t.String(),
    tenantID: t.String(),
  }),
  Applications_ListKeyCredentialsQuery: t.Object({ 'api-version': t.String() }),
  Applications_UpdateKeyCredentialsParams: t.Object({
    applicationObjectId: t.String(),
    tenantID: t.String(),
  }),
  Applications_UpdateKeyCredentialsQuery: t.Object({ 'api-version': t.String() }),
  Applications_ListOwnersParams: t.Object({
    applicationObjectId: t.String(),
    tenantID: t.String(),
  }),
  Applications_ListOwnersQuery: t.Object({ 'api-version': t.String() }),
  Applications_ListPasswordCredentialsParams: t.Object({
    applicationObjectId: t.String(),
    tenantID: t.String(),
  }),
  Applications_ListPasswordCredentialsQuery: t.Object({ 'api-version': t.String() }),
  Applications_UpdatePasswordCredentialsParams: t.Object({
    applicationObjectId: t.String(),
    tenantID: t.String(),
  }),
  Applications_UpdatePasswordCredentialsQuery: t.Object({ 'api-version': t.String() }),
} as const

export type ApplicationsModel = {
  [k in keyof typeof ApplicationsModel]: UnwrapSchema<(typeof ApplicationsModel)[k]>
}
