import { t, type UnwrapSchema } from 'elysia'

export const ActionDeprovisionbyoipcidrModel = {
  GET_DeprovisionByoipCidrQuery: t.Object({
    Cidr: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeprovisionByoipCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeprovisionByoipCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeprovisionByoipCidrQuery: t.Object({
    Action: t.Literal('DeprovisionByoipCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeprovisionByoipCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeprovisionbyoipcidrModel = {
  [k in keyof typeof ActionDeprovisionbyoipcidrModel]: UnwrapSchema<
    (typeof ActionDeprovisionbyoipcidrModel)[k]
  >
}
