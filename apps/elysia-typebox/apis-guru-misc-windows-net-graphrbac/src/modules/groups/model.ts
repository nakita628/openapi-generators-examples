import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  Groups_ListParams: t.Object({ tenantID: t.String() }),
  Groups_ListQuery: t.Object({ $filter: t.Optional(t.String()), 'api-version': t.String() }),
  Groups_CreateParams: t.Object({ tenantID: t.String() }),
  Groups_CreateQuery: t.Object({ 'api-version': t.String() }),
  Groups_AddMemberParams: t.Object({ groupObjectId: t.String(), tenantID: t.String() }),
  Groups_AddMemberQuery: t.Object({ 'api-version': t.String() }),
  Groups_RemoveMemberParams: t.Object({
    groupObjectId: t.String(),
    memberObjectId: t.String(),
    tenantID: t.String(),
  }),
  Groups_RemoveMemberQuery: t.Object({ 'api-version': t.String() }),
  Groups_GetParams: t.Object({ groupObjectId: t.String(), tenantID: t.String() }),
  Groups_GetQuery: t.Object({ 'api-version': t.String() }),
  Groups_DeleteParams: t.Object({ groupObjectId: t.String(), tenantID: t.String() }),
  Groups_DeleteQuery: t.Object({ 'api-version': t.String() }),
  Groups_AddOwnerParams: t.Object({ groupObjectId: t.String(), tenantID: t.String() }),
  Groups_AddOwnerQuery: t.Object({ 'api-version': t.String() }),
  Groups_RemoveOwnerParams: t.Object({
    groupObjectId: t.String(),
    ownerObjectId: t.String(),
    tenantID: t.String(),
  }),
  Groups_RemoveOwnerQuery: t.Object({ 'api-version': t.String() }),
  Groups_GetMemberGroupsParams: t.Object({ groupObjectId: t.String(), tenantID: t.String() }),
  Groups_GetMemberGroupsQuery: t.Object({ 'api-version': t.String() }),
  Groups_GetGroupMembersParams: t.Object({ groupObjectId: t.String(), tenantID: t.String() }),
  Groups_GetGroupMembersQuery: t.Object({ 'api-version': t.String() }),
  Groups_ListOwnersParams: t.Object({ groupObjectId: t.String(), tenantID: t.String() }),
  Groups_ListOwnersQuery: t.Object({ 'api-version': t.String() }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
