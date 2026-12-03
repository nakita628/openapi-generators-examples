import { t, type UnwrapSchema } from 'elysia'

export const PermissionModel = {
  GetPermissionParams: t.Object({ PermissionId: t.String() }),
  GetPermissionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutPermissionParams: t.Object({ PermissionId: t.String() }),
  PutPermissionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePermissionParams: t.Object({ PermissionId: t.String() }),
  DeletePermissionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PatchPermissionParams: t.Object({ PermissionId: t.String() }),
  PatchPermissionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromPermissionParams: t.Object({ PermissionId: t.String(), TagId: t.String() }),
  GetTagFromPermissionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutPermissionTagParams: t.Object({ PermissionId: t.String(), TagId: t.String() }),
  PutPermissionTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeletePermissionTagParams: t.Object({ PermissionId: t.String(), TagId: t.String() }),
  DeletePermissionTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromPermissionParams: t.Object({ PermissionId: t.String() }),
  GetTagsFromPermissionHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type PermissionModel = {
  [k in keyof typeof PermissionModel]: UnwrapSchema<(typeof PermissionModel)[k]>
}
