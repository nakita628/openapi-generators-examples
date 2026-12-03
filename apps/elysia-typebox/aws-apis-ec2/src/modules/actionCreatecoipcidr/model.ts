import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatecoipcidrModel = {
  GET_CreateCoipCidrQuery: t.Object({
    Cidr: t.String(),
    CoipPoolId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateCoipCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateCoipCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateCoipCidrQuery: t.Object({
    Action: t.Literal('CreateCoipCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateCoipCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatecoipcidrModel = {
  [k in keyof typeof ActionCreatecoipcidrModel]: UnwrapSchema<(typeof ActionCreatecoipcidrModel)[k]>
}
