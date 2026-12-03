import { t, type UnwrapSchema } from 'elysia'

export const ActionMonitorinstancesModel = {
  GET_MonitorInstancesQuery: t.Object({
    InstanceId: t.Array(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('MonitorInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_MonitorInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_MonitorInstancesQuery: t.Object({
    Action: t.Literal('MonitorInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_MonitorInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionMonitorinstancesModel = {
  [k in keyof typeof ActionMonitorinstancesModel]: UnwrapSchema<
    (typeof ActionMonitorinstancesModel)[k]
  >
}
