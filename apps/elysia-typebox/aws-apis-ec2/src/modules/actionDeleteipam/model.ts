import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteipamModel = {
  GET_DeleteIpamQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamId: t.String(),
    Cascade: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteIpam'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteIpamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteIpamQuery: t.Object({
    Action: t.Literal('DeleteIpam'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteIpamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteipamModel = {
  [k in keyof typeof ActionDeleteipamModel]: UnwrapSchema<(typeof ActionDeleteipamModel)[k]>
}
