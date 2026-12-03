import { t, type UnwrapSchema } from 'elysia'
import { RequestIpamResourceTagSchema } from '../../components/schemas'

export const ActionModifyipampoolModel = {
  GET_ModifyIpamPoolQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamPoolId: t.String(),
    Description: t.Optional(t.String()),
    AutoImport: t.Optional(t.Boolean()),
    AllocationMinNetmaskLength: t.Optional(t.Integer({ minimum: 0, maximum: 128 })),
    AllocationMaxNetmaskLength: t.Optional(t.Integer({ minimum: 0, maximum: 128 })),
    AllocationDefaultNetmaskLength: t.Optional(t.Integer({ minimum: 0, maximum: 128 })),
    ClearAllocationDefaultNetmaskLength: t.Optional(t.Boolean()),
    AddAllocationResourceTag: t.Optional(
      t.Array(t.Intersect([RequestIpamResourceTagSchema, t.Unknown()])),
    ),
    RemoveAllocationResourceTag: t.Optional(
      t.Array(t.Intersect([RequestIpamResourceTagSchema, t.Unknown()])),
    ),
    Action: t.Literal('ModifyIpamPool'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyIpamPoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyIpamPoolQuery: t.Object({
    Action: t.Literal('ModifyIpamPool'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyIpamPoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyipampoolModel = {
  [k in keyof typeof ActionModifyipampoolModel]: UnwrapSchema<(typeof ActionModifyipampoolModel)[k]>
}
