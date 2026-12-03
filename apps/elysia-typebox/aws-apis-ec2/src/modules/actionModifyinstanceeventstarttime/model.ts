import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyinstanceeventstarttimeModel = {
  GET_ModifyInstanceEventStartTimeQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceId: t.String(),
    InstanceEventId: t.String(),
    NotBefore: t.Date(),
    Action: t.Literal('ModifyInstanceEventStartTime'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyInstanceEventStartTimeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyInstanceEventStartTimeQuery: t.Object({
    Action: t.Literal('ModifyInstanceEventStartTime'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyInstanceEventStartTimeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyinstanceeventstarttimeModel = {
  [k in keyof typeof ActionModifyinstanceeventstarttimeModel]: UnwrapSchema<
    (typeof ActionModifyinstanceeventstarttimeModel)[k]
  >
}
