import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionGetipampoolallocationsModel = {
  GET_GetIpamPoolAllocationsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamPoolId: t.String(),
    IpamPoolAllocationId: t.Optional(t.String()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ minimum: 1000, maximum: 100000 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetIpamPoolAllocations'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetIpamPoolAllocationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetIpamPoolAllocationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetIpamPoolAllocations'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetIpamPoolAllocationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetipampoolallocationsModel = {
  [k in keyof typeof ActionGetipampoolallocationsModel]: UnwrapSchema<
    (typeof ActionGetipampoolallocationsModel)[k]
  >
}
