import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema, StringSchema } from '../../components/schemas'

export const ActionGetipamresourcecidrsModel = {
  GET_GetIpamResourceCidrsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    IpamScopeId: t.String(),
    IpamPoolId: t.Optional(t.String()),
    ResourceId: t.Optional(t.String()),
    ResourceType: t.Optional(
      t.UnionEnum(['vpc', 'subnet', 'eip', 'public-ipv4-pool', 'ipv6-pool'], {
        default: undefined,
      }),
    ),
    ResourceTag: t.Optional(
      t.ObjectString(
        {
          Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'A tag on an IPAM resource.' },
      ),
    ),
    ResourceOwner: t.Optional(t.String()),
    Action: t.Literal('GetIpamResourceCidrs'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetIpamResourceCidrsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetIpamResourceCidrsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetIpamResourceCidrs'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetIpamResourceCidrsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetipamresourcecidrsModel = {
  [k in keyof typeof ActionGetipamresourcecidrsModel]: UnwrapSchema<
    (typeof ActionGetipamresourcecidrsModel)[k]
  >
}
