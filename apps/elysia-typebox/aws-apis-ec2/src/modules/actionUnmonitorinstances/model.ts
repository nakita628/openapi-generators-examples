import { t, type UnwrapSchema } from 'elysia'

export const ActionUnmonitorinstancesModel = {
  GET_UnmonitorInstancesQuery: t.Object({
    InstanceId: t.Array(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('UnmonitorInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_UnmonitorInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UnmonitorInstancesQuery: t.Object({
    Action: t.Literal('UnmonitorInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_UnmonitorInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUnmonitorinstancesModel = {
  [k in keyof typeof ActionUnmonitorinstancesModel]: UnwrapSchema<
    (typeof ActionUnmonitorinstancesModel)[k]
  >
}
