import { t, type UnwrapSchema } from 'elysia'

export const ActionStopinstancesModel = {
  GET_StopInstancesQuery: t.Object({
    InstanceId: t.Array(t.String()),
    Hibernate: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    Force: t.Optional(t.Boolean()),
    Action: t.Literal('StopInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_StopInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StopInstancesQuery: t.Object({
    Action: t.Literal('StopInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_StopInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStopinstancesModel = {
  [k in keyof typeof ActionStopinstancesModel]: UnwrapSchema<(typeof ActionStopinstancesModel)[k]>
}
