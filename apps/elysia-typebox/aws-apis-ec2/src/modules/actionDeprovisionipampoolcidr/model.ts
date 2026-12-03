import { t, type UnwrapSchema } from 'elysia'

export const ActionDeprovisionipampoolcidrModel = {
  GET_DeprovisionIpamPoolCidrQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamPoolId: t.String(),
    Cidr: t.Optional(t.String()),
    Action: t.Literal('DeprovisionIpamPoolCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeprovisionIpamPoolCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeprovisionIpamPoolCidrQuery: t.Object({
    Action: t.Literal('DeprovisionIpamPoolCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeprovisionIpamPoolCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeprovisionipampoolcidrModel = {
  [k in keyof typeof ActionDeprovisionipampoolcidrModel]: UnwrapSchema<
    (typeof ActionDeprovisionipampoolcidrModel)[k]
  >
}
