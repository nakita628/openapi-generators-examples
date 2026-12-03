import { t, type UnwrapSchema } from 'elysia'

export const ActionDeprovisionpublicipv4poolcidrModel = {
  GET_DeprovisionPublicIpv4PoolCidrQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    PoolId: t.String(),
    Cidr: t.String(),
    Action: t.Literal('DeprovisionPublicIpv4PoolCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeprovisionPublicIpv4PoolCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeprovisionPublicIpv4PoolCidrQuery: t.Object({
    Action: t.Literal('DeprovisionPublicIpv4PoolCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeprovisionPublicIpv4PoolCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeprovisionpublicipv4poolcidrModel = {
  [k in keyof typeof ActionDeprovisionpublicipv4poolcidrModel]: UnwrapSchema<
    (typeof ActionDeprovisionpublicipv4poolcidrModel)[k]
  >
}
