import { t, type UnwrapSchema } from 'elysia'

export const ActionStartinstancesModel = {
  GET_StartInstancesQuery: t.Object({
    InstanceId: t.Array(t.String()),
    AdditionalInfo: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('StartInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_StartInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartInstancesQuery: t.Object({
    Action: t.Literal('StartInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_StartInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartinstancesModel = {
  [k in keyof typeof ActionStartinstancesModel]: UnwrapSchema<(typeof ActionStartinstancesModel)[k]>
}
