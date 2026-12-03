import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  Users_ListParams: t.Object({ tenantID: t.String() }),
  Users_ListQuery: t.Object({
    $filter: t.Optional(t.String()),
    $expand: t.Optional(t.String()),
    $top: t.Optional(t.Integer({ minimum: 1, maximum: 999, default: 100 })),
    'api-version': t.String(),
  }),
  Users_CreateParams: t.Object({ tenantID: t.String() }),
  Users_CreateQuery: t.Object({ 'api-version': t.String() }),
  Users_GetMemberGroupsParams: t.Object({ upnOrObjectId: t.String(), tenantID: t.String() }),
  Users_GetMemberGroupsQuery: t.Object({ 'api-version': t.String() }),
  Users_GetParams: t.Object({ upnOrObjectId: t.String(), tenantID: t.String() }),
  Users_GetQuery: t.Object({ 'api-version': t.String() }),
  Users_DeleteParams: t.Object({ upnOrObjectId: t.String(), tenantID: t.String() }),
  Users_DeleteQuery: t.Object({ 'api-version': t.String() }),
  Users_UpdateParams: t.Object({ upnOrObjectId: t.String(), tenantID: t.String() }),
  Users_UpdateQuery: t.Object({ 'api-version': t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
