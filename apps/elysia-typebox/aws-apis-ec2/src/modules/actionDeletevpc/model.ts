import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletevpcModel = {
  GET_DeleteVpcQuery: t.Object({
    VpcId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteVpc'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteVpcHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVpcQuery: t.Object({
    Action: t.Literal('DeleteVpc'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteVpcHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletevpcModel = {
  [k in keyof typeof ActionDeletevpcModel]: UnwrapSchema<(typeof ActionDeletevpcModel)[k]>
}
