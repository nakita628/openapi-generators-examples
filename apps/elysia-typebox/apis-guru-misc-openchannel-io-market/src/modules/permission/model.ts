import { t, type UnwrapSchema } from 'elysia'

export const PermissionModel = {
  getPermissionAppsByAppIdParams: t.Object({ appId: t.String() }),
  getPermissionAppsByAppIdQuery: t.Object({ userId: t.String() }),
  postPermissionAppsByAppIdParams: t.Object({ appId: t.String() }),
  postPermissionAppsByAppIdQuery: t.Object({
    userId: t.String(),
    date: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    ip: t.Optional(t.String()),
  }),
  deletePermissionAppsByAppIdParams: t.Object({ appId: t.String() }),
  deletePermissionAppsByAppIdQuery: t.Object({ userId: t.String() }),
} as const

export type PermissionModel = {
  [k in keyof typeof PermissionModel]: UnwrapSchema<(typeof PermissionModel)[k]>
}
