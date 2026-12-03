import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatedefaultsubnetModel = {
  GET_CreateDefaultSubnetQuery: t.Object({
    AvailabilityZone: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Ipv6Native: t.Optional(t.Boolean()),
    Action: t.Literal('CreateDefaultSubnet'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateDefaultSubnetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateDefaultSubnetQuery: t.Object({
    Action: t.Literal('CreateDefaultSubnet'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateDefaultSubnetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatedefaultsubnetModel = {
  [k in keyof typeof ActionCreatedefaultsubnetModel]: UnwrapSchema<
    (typeof ActionCreatedefaultsubnetModel)[k]
  >
}
