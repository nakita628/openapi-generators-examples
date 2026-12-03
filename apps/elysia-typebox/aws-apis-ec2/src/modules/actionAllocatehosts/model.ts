import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionAllocatehostsModel = {
  GET_AllocateHostsQuery: t.Object({
    AutoPlacement: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    AvailabilityZone: t.String(),
    ClientToken: t.Optional(t.String()),
    InstanceType: t.Optional(t.String()),
    InstanceFamily: t.Optional(t.String()),
    Quantity: t.Integer({ maximum: 9007199254740991 }),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    HostRecovery: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    OutpostArn: t.Optional(t.String()),
    HostMaintenance: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    Action: t.Literal('AllocateHosts'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AllocateHostsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AllocateHostsQuery: t.Object({
    Action: t.Literal('AllocateHosts'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AllocateHostsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAllocatehostsModel = {
  [k in keyof typeof ActionAllocatehostsModel]: UnwrapSchema<(typeof ActionAllocatehostsModel)[k]>
}
