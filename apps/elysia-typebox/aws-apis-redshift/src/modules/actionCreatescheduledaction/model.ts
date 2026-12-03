import { t, type UnwrapSchema } from 'elysia'
import {
  PauseClusterMessageSchema,
  ResizeClusterMessageSchema,
  ResumeClusterMessageSchema,
} from '../../components/schemas'

export const ActionCreatescheduledactionModel = {
  GET_CreateScheduledActionQuery: t.Object({
    ScheduledActionName: t.String({ maxLength: 2147483647 }),
    TargetAction: t.ObjectString(
      {
        ResizeCluster: t.Optional(t.Intersect([ResizeClusterMessageSchema, t.Unknown()])),
        PauseCluster: t.Optional(t.Intersect([PauseClusterMessageSchema, t.Unknown()])),
        ResumeCluster: t.Optional(t.Intersect([ResumeClusterMessageSchema, t.Unknown()])),
      },
      {
        description:
          'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
      },
    ),
    Schedule: t.String({ maxLength: 2147483647 }),
    IamRole: t.String({ maxLength: 2147483647 }),
    ScheduledActionDescription: t.Optional(t.String({ maxLength: 2147483647 })),
    StartTime: t.Optional(t.Date()),
    EndTime: t.Optional(t.Date()),
    Enable: t.Optional(t.Boolean()),
    Action: t.Literal('CreateScheduledAction'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateScheduledActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateScheduledActionQuery: t.Object({
    Action: t.Literal('CreateScheduledAction'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateScheduledActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatescheduledactionModel = {
  [k in keyof typeof ActionCreatescheduledactionModel]: UnwrapSchema<
    (typeof ActionCreatescheduledactionModel)[k]
  >
}
