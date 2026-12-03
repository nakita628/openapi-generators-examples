import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteipamresourcediscoveryModel = {
  GET_DeleteIpamResourceDiscoveryQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamResourceDiscoveryId: t.String(),
    Action: t.Literal('DeleteIpamResourceDiscovery'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteIpamResourceDiscoveryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteIpamResourceDiscoveryQuery: t.Object({
    Action: t.Literal('DeleteIpamResourceDiscovery'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteIpamResourceDiscoveryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteipamresourcediscoveryModel = {
  [k in keyof typeof ActionDeleteipamresourcediscoveryModel]: UnwrapSchema<
    (typeof ActionDeleteipamresourcediscoveryModel)[k]
  >
}
