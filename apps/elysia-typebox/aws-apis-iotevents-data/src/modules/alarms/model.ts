import { t, type UnwrapSchema } from 'elysia'
import {
  AcknowledgeAlarmActionRequestSchema,
  DisableAlarmActionRequestSchema,
  EnableAlarmActionRequestSchema,
  ResetAlarmActionRequestSchema,
  SnoozeAlarmActionRequestSchema,
} from '../../components/schemas'

export const AlarmsModel = {
  BatchAcknowledgeAlarmHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchAcknowledgeAlarmBody: t.Object({
    acknowledgeActionRequests: t.Array(AcknowledgeAlarmActionRequestSchema, {
      minItems: 1,
      description:
        'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
    }),
  }),
  BatchDisableAlarmHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDisableAlarmBody: t.Object({
    disableActionRequests: t.Array(DisableAlarmActionRequestSchema, {
      minItems: 1,
      description:
        'The list of disable action requests. You can specify up to 10 requests per operation.',
    }),
  }),
  BatchEnableAlarmHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchEnableAlarmBody: t.Object({
    enableActionRequests: t.Array(EnableAlarmActionRequestSchema, {
      minItems: 1,
      description:
        'The list of enable action requests. You can specify up to 10 requests per operation.',
    }),
  }),
  BatchResetAlarmHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchResetAlarmBody: t.Object({
    resetActionRequests: t.Array(ResetAlarmActionRequestSchema, {
      minItems: 1,
      description:
        'The list of reset action requests. You can specify up to 10 requests per operation.',
    }),
  }),
  BatchSnoozeAlarmHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchSnoozeAlarmBody: t.Object({
    snoozeActionRequests: t.Array(SnoozeAlarmActionRequestSchema, {
      minItems: 1,
      description:
        'The list of snooze action requests. You can specify up to 10 requests per operation.',
    }),
  }),
  DescribeAlarmParams: t.Object({
    alarmModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  DescribeAlarmQuery: t.Object({
    keyValue: t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9\\-_:]+$', minLength: 1, maxLength: 128 }),
    ),
  }),
  DescribeAlarmHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAlarmsParams: t.Object({
    alarmModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  ListAlarmsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListAlarmsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AlarmsModel = { [k in keyof typeof AlarmsModel]: UnwrapSchema<(typeof AlarmsModel)[k]> }
