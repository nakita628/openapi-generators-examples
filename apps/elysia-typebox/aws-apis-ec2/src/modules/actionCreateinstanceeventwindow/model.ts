import { t, type UnwrapSchema } from 'elysia'
import {
  InstanceEventWindowTimeRangeRequestSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionCreateinstanceeventwindowModel = {
  GET_CreateInstanceEventWindowQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Name: t.Optional(t.String()),
    TimeRange: t.Optional(t.Array(InstanceEventWindowTimeRangeRequestSchema)),
    CronExpression: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateInstanceEventWindow'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateInstanceEventWindowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateInstanceEventWindowQuery: t.Object({
    Action: t.Literal('CreateInstanceEventWindow'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateInstanceEventWindowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateinstanceeventwindowModel = {
  [k in keyof typeof ActionCreateinstanceeventwindowModel]: UnwrapSchema<
    (typeof ActionCreateinstanceeventwindowModel)[k]
  >
}
