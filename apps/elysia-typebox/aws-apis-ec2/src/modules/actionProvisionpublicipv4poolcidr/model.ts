import { t, type UnwrapSchema } from 'elysia'

export const ActionProvisionpublicipv4poolcidrModel = {
  GET_ProvisionPublicIpv4PoolCidrQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamPoolId: t.String(),
    PoolId: t.String(),
    NetmaskLength: t.Integer({ maximum: 9007199254740991 }),
    Action: t.Literal('ProvisionPublicIpv4PoolCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ProvisionPublicIpv4PoolCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ProvisionPublicIpv4PoolCidrQuery: t.Object({
    Action: t.Literal('ProvisionPublicIpv4PoolCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ProvisionPublicIpv4PoolCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionProvisionpublicipv4poolcidrModel = {
  [k in keyof typeof ActionProvisionpublicipv4poolcidrModel]: UnwrapSchema<
    (typeof ActionProvisionpublicipv4poolcidrModel)[k]
  >
}
