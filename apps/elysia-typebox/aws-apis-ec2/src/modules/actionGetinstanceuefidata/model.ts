import { t, type UnwrapSchema } from 'elysia'

export const ActionGetinstanceuefidataModel = {
  GET_GetInstanceUefiDataQuery: t.Object({
    InstanceId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetInstanceUefiData'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetInstanceUefiDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetInstanceUefiDataQuery: t.Object({
    Action: t.Literal('GetInstanceUefiData'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetInstanceUefiDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetinstanceuefidataModel = {
  [k in keyof typeof ActionGetinstanceuefidataModel]: UnwrapSchema<
    (typeof ActionGetinstanceuefidataModel)[k]
  >
}
