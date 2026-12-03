import { t, type UnwrapSchema } from 'elysia'

export const PermissionsModel = {
  GetPermissionsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostPermissionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllPermissionsWithTagParams: t.Object({ TagId: t.String() }),
  GetAllPermissionsWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllPermissionTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type PermissionsModel = {
  [k in keyof typeof PermissionsModel]: UnwrapSchema<(typeof PermissionsModel)[k]>
}
