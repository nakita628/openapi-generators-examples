import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionGetipamdiscoveredresourcecidrsModel = {
  GET_GetIpamDiscoveredResourceCidrsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamResourceDiscoveryId: t.String(),
    ResourceRegion: t.String(),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    Action: t.Literal('GetIpamDiscoveredResourceCidrs'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetIpamDiscoveredResourceCidrsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetIpamDiscoveredResourceCidrsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetIpamDiscoveredResourceCidrs'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetIpamDiscoveredResourceCidrsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetipamdiscoveredresourcecidrsModel = {
  [k in keyof typeof ActionGetipamdiscoveredresourcecidrsModel]: UnwrapSchema<
    (typeof ActionGetipamdiscoveredresourcecidrsModel)[k]
  >
}
