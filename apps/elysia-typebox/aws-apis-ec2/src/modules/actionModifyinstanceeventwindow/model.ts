import { t, type UnwrapSchema } from 'elysia'
import { InstanceEventWindowTimeRangeRequestSchema } from '../../components/schemas'

export const ActionModifyinstanceeventwindowModel = {
  GET_ModifyInstanceEventWindowQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Name: t.Optional(t.String()),
    InstanceEventWindowId: t.String(),
    TimeRange: t.Optional(t.Array(InstanceEventWindowTimeRangeRequestSchema)),
    CronExpression: t.Optional(t.String()),
    Action: t.Literal('ModifyInstanceEventWindow'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyInstanceEventWindowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyInstanceEventWindowQuery: t.Object({
    Action: t.Literal('ModifyInstanceEventWindow'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyInstanceEventWindowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyinstanceeventwindowModel = {
  [k in keyof typeof ActionModifyinstanceeventwindowModel]: UnwrapSchema<
    (typeof ActionModifyinstanceeventwindowModel)[k]
  >
}
