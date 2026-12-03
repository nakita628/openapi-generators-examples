import { t, type UnwrapSchema } from 'elysia'

export const ServiceprincipalsModel = {
  ServicePrincipals_ListParams: t.Object({ tenantID: t.String() }),
  ServicePrincipals_ListQuery: t.Object({
    $filter: t.Optional(t.String()),
    'api-version': t.String(),
  }),
  ServicePrincipals_CreateParams: t.Object({ tenantID: t.String() }),
  ServicePrincipals_CreateQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_GetParams: t.Object({ objectId: t.String(), tenantID: t.String() }),
  ServicePrincipals_GetQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_DeleteParams: t.Object({ objectId: t.String(), tenantID: t.String() }),
  ServicePrincipals_DeleteQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_UpdateParams: t.Object({ objectId: t.String(), tenantID: t.String() }),
  ServicePrincipals_UpdateQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_AddOwnerParams: t.Object({ objectId: t.String(), tenantID: t.String() }),
  ServicePrincipals_AddOwnerQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_RemoveOwnerParams: t.Object({
    objectId: t.String(),
    ownerObjectId: t.String(),
    tenantID: t.String(),
  }),
  ServicePrincipals_RemoveOwnerQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_ListAppRoleAssignedToParams: t.Object({
    objectId: t.String(),
    tenantID: t.String(),
  }),
  ServicePrincipals_ListAppRoleAssignedToQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_ListAppRoleAssignmentsParams: t.Object({
    objectId: t.String(),
    tenantID: t.String(),
  }),
  ServicePrincipals_ListAppRoleAssignmentsQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_ListKeyCredentialsParams: t.Object({
    objectId: t.String(),
    tenantID: t.String(),
  }),
  ServicePrincipals_ListKeyCredentialsQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_UpdateKeyCredentialsParams: t.Object({
    objectId: t.String(),
    tenantID: t.String(),
  }),
  ServicePrincipals_UpdateKeyCredentialsQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_ListOwnersParams: t.Object({ objectId: t.String(), tenantID: t.String() }),
  ServicePrincipals_ListOwnersQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_ListPasswordCredentialsParams: t.Object({
    objectId: t.String(),
    tenantID: t.String(),
  }),
  ServicePrincipals_ListPasswordCredentialsQuery: t.Object({ 'api-version': t.String() }),
  ServicePrincipals_UpdatePasswordCredentialsParams: t.Object({
    objectId: t.String(),
    tenantID: t.String(),
  }),
  ServicePrincipals_UpdatePasswordCredentialsQuery: t.Object({ 'api-version': t.String() }),
} as const

export type ServiceprincipalsModel = {
  [k in keyof typeof ServiceprincipalsModel]: UnwrapSchema<(typeof ServiceprincipalsModel)[k]>
}
