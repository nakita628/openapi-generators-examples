import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionAssociateipamresourcediscoveryModel = {
  GET_AssociateIpamResourceDiscoveryQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamId: t.String(),
    IpamResourceDiscoveryId: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('AssociateIpamResourceDiscovery'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateIpamResourceDiscoveryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateIpamResourceDiscoveryQuery: t.Object({
    Action: t.Literal('AssociateIpamResourceDiscovery'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateIpamResourceDiscoveryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociateipamresourcediscoveryModel = {
  [k in keyof typeof ActionAssociateipamresourcediscoveryModel]: UnwrapSchema<
    (typeof ActionAssociateipamresourcediscoveryModel)[k]
  >
}
