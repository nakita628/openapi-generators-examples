import { t, type UnwrapSchema } from 'elysia'

export const ActionAllocateipampoolcidrModel = {
  GET_AllocateIpamPoolCidrQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamPoolId: t.String(),
    Cidr: t.Optional(t.String()),
    NetmaskLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ClientToken: t.Optional(t.String()),
    Description: t.Optional(t.String()),
    PreviewNextCidr: t.Optional(t.Boolean()),
    DisallowedCidr: t.Optional(t.Array(t.String())),
    Action: t.Literal('AllocateIpamPoolCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AllocateIpamPoolCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AllocateIpamPoolCidrQuery: t.Object({
    Action: t.Literal('AllocateIpamPoolCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AllocateIpamPoolCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAllocateipampoolcidrModel = {
  [k in keyof typeof ActionAllocateipampoolcidrModel]: UnwrapSchema<
    (typeof ActionAllocateipampoolcidrModel)[k]
  >
}
