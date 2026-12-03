import { t, type UnwrapSchema } from 'elysia'

export const ActionGetlaunchtemplatedataModel = {
  GET_GetLaunchTemplateDataQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceId: t.String(),
    Action: t.Literal('GetLaunchTemplateData'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetLaunchTemplateDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetLaunchTemplateDataQuery: t.Object({
    Action: t.Literal('GetLaunchTemplateData'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetLaunchTemplateDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetlaunchtemplatedataModel = {
  [k in keyof typeof ActionGetlaunchtemplatedataModel]: UnwrapSchema<
    (typeof ActionGetlaunchtemplatedataModel)[k]
  >
}
