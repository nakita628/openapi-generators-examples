import { t, type UnwrapSchema } from 'elysia'

export const ActionRebootinstancesModel = {
  GET_RebootInstancesQuery: t.Object({
    InstanceId: t.Array(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('RebootInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RebootInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RebootInstancesQuery: t.Object({
    Action: t.Literal('RebootInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RebootInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRebootinstancesModel = {
  [k in keyof typeof ActionRebootinstancesModel]: UnwrapSchema<
    (typeof ActionRebootinstancesModel)[k]
  >
}
