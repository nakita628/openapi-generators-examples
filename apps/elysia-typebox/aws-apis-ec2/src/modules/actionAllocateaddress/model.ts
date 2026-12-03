import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionAllocateaddressModel = {
  GET_AllocateAddressQuery: t.Object({
    Domain: t.Optional(t.UnionEnum(['vpc', 'standard'], { default: undefined })),
    Address: t.Optional(t.String()),
    PublicIpv4Pool: t.Optional(t.String()),
    NetworkBorderGroup: t.Optional(t.String()),
    CustomerOwnedIpv4Pool: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('AllocateAddress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AllocateAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AllocateAddressQuery: t.Object({
    Action: t.Literal('AllocateAddress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AllocateAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAllocateaddressModel = {
  [k in keyof typeof ActionAllocateaddressModel]: UnwrapSchema<
    (typeof ActionAllocateaddressModel)[k]
  >
}
