import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateeventsubscriptionModel = {
  GET_CreateEventSubscriptionQuery: t.Object({
    SubscriptionName: t.String({ maxLength: 2147483647 }),
    SnsTopicArn: t.String({ maxLength: 2147483647 }),
    SourceType: t.Optional(t.String({ maxLength: 2147483647 })),
    SourceIds: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    EventCategories: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    Severity: t.Optional(t.String({ maxLength: 2147483647 })),
    Enabled: t.Optional(t.Boolean()),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateEventSubscription'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateEventSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateEventSubscriptionQuery: t.Object({
    Action: t.Literal('CreateEventSubscription'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateEventSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateeventsubscriptionModel = {
  [k in keyof typeof ActionCreateeventsubscriptionModel]: UnwrapSchema<
    (typeof ActionCreateeventsubscriptionModel)[k]
  >
}
