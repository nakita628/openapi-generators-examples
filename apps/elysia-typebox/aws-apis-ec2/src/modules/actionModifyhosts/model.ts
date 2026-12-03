import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyhostsModel = {
  GET_ModifyHostsQuery: t.Object({
    AutoPlacement: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    HostId: t.Array(t.String()),
    HostRecovery: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    InstanceType: t.Optional(t.String()),
    InstanceFamily: t.Optional(t.String()),
    HostMaintenance: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    Action: t.Literal('ModifyHosts'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyHostsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyHostsQuery: t.Object({
    Action: t.Literal('ModifyHosts'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyHostsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyhostsModel = {
  [k in keyof typeof ActionModifyhostsModel]: UnwrapSchema<(typeof ActionModifyhostsModel)[k]>
}
