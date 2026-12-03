import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletefleetsModel = {
  GET_DeleteFleetsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    FleetId: t.Array(t.String()),
    TerminateInstances: t.Boolean(),
    Action: t.Literal('DeleteFleets'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteFleetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteFleetsQuery: t.Object({
    Action: t.Literal('DeleteFleets'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteFleetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletefleetsModel = {
  [k in keyof typeof ActionDeletefleetsModel]: UnwrapSchema<(typeof ActionDeletefleetsModel)[k]>
}
