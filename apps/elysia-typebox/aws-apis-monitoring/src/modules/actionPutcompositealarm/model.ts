import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionPutcompositealarmModel = {
  GET_PutCompositeAlarmQuery: t.Object({
    ActionsEnabled: t.Optional(t.Boolean()),
    AlarmActions: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 1024 }), { maxItems: 5 })),
    AlarmDescription: t.Optional(t.String({ minLength: 0, maxLength: 1024 })),
    AlarmName: t.String({ minLength: 1, maxLength: 255 }),
    AlarmRule: t.String({ minLength: 1, maxLength: 10240 }),
    InsufficientDataActions: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 1024 }), { maxItems: 5 }),
    ),
    OKActions: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 1024 }), { maxItems: 5 })),
    Tags: t.Optional(t.Array(TagSchema)),
    ActionsSuppressor: t.Optional(t.String({ minLength: 1, maxLength: 1600 })),
    ActionsSuppressorWaitPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ActionsSuppressorExtensionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('PutCompositeAlarm'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_PutCompositeAlarmHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutCompositeAlarmQuery: t.Object({
    Action: t.Literal('PutCompositeAlarm'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_PutCompositeAlarmHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutcompositealarmModel = {
  [k in keyof typeof ActionPutcompositealarmModel]: UnwrapSchema<
    (typeof ActionPutcompositealarmModel)[k]
  >
}
