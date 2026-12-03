import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ActionProvisionipampoolcidrModel = {
  GET_ProvisionIpamPoolCidrQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamPoolId: t.String(),
    Cidr: t.Optional(t.String()),
    CidrAuthorizationContext: t.Optional(
      t.ObjectString(
        {
          Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Signature: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.',
        },
      ),
    ),
    NetmaskLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('ProvisionIpamPoolCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ProvisionIpamPoolCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ProvisionIpamPoolCidrQuery: t.Object({
    Action: t.Literal('ProvisionIpamPoolCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ProvisionIpamPoolCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionProvisionipampoolcidrModel = {
  [k in keyof typeof ActionProvisionipampoolcidrModel]: UnwrapSchema<
    (typeof ActionProvisionipampoolcidrModel)[k]
  >
}
