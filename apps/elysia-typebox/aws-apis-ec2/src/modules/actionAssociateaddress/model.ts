import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociateaddressModel = {
  GET_AssociateAddressQuery: t.Object({
    AllocationId: t.Optional(t.String()),
    InstanceId: t.Optional(t.String()),
    PublicIp: t.Optional(t.String()),
    AllowReassociation: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    NetworkInterfaceId: t.Optional(t.String()),
    PrivateIpAddress: t.Optional(t.String()),
    Action: t.Literal('AssociateAddress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateAddressQuery: t.Object({
    Action: t.Literal('AssociateAddress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociateaddressModel = {
  [k in keyof typeof ActionAssociateaddressModel]: UnwrapSchema<
    (typeof ActionAssociateaddressModel)[k]
  >
}
