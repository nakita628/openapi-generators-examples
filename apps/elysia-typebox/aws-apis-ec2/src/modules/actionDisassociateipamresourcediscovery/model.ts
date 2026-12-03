import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociateipamresourcediscoveryModel = {
  GET_DisassociateIpamResourceDiscoveryQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamResourceDiscoveryAssociationId: t.String(),
    Action: t.Literal('DisassociateIpamResourceDiscovery'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisassociateIpamResourceDiscoveryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateIpamResourceDiscoveryQuery: t.Object({
    Action: t.Literal('DisassociateIpamResourceDiscovery'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisassociateIpamResourceDiscoveryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociateipamresourcediscoveryModel = {
  [k in keyof typeof ActionDisassociateipamresourcediscoveryModel]: UnwrapSchema<
    (typeof ActionDisassociateipamresourcediscoveryModel)[k]
  >
}
