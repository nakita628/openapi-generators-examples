import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteinstanceeventwindowModel = {
  GET_DeleteInstanceEventWindowQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ForceDelete: t.Optional(t.Boolean()),
    InstanceEventWindowId: t.String(),
    Action: t.Literal('DeleteInstanceEventWindow'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteInstanceEventWindowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteInstanceEventWindowQuery: t.Object({
    Action: t.Literal('DeleteInstanceEventWindow'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteInstanceEventWindowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteinstanceeventwindowModel = {
  [k in keyof typeof ActionDeleteinstanceeventwindowModel]: UnwrapSchema<
    (typeof ActionDeleteinstanceeventwindowModel)[k]
  >
}
