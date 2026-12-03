import { t, type UnwrapSchema } from 'elysia'

export const ActionAdvertisebyoipcidrModel = {
  GET_AdvertiseByoipCidrQuery: t.Object({
    Cidr: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AdvertiseByoipCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AdvertiseByoipCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AdvertiseByoipCidrQuery: t.Object({
    Action: t.Literal('AdvertiseByoipCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AdvertiseByoipCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAdvertisebyoipcidrModel = {
  [k in keyof typeof ActionAdvertisebyoipcidrModel]: UnwrapSchema<
    (typeof ActionAdvertisebyoipcidrModel)[k]
  >
}
