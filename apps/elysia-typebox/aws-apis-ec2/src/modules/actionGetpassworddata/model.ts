import { t, type UnwrapSchema } from 'elysia'

export const ActionGetpassworddataModel = {
  GET_GetPasswordDataQuery: t.Object({
    InstanceId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetPasswordData'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetPasswordDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetPasswordDataQuery: t.Object({
    Action: t.Literal('GetPasswordData'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetPasswordDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetpassworddataModel = {
  [k in keyof typeof ActionGetpassworddataModel]: UnwrapSchema<
    (typeof ActionGetpassworddataModel)[k]
  >
}
