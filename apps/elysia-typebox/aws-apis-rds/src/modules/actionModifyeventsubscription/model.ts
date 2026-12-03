import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyeventsubscriptionModel = {
  GET_ModifyEventSubscriptionQuery: t.Object({
    SubscriptionName: t.String(),
    SnsTopicArn: t.Optional(t.String()),
    SourceType: t.Optional(t.String()),
    EventCategories: t.Optional(t.Array(t.String())),
    Enabled: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyEventSubscription'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyEventSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyEventSubscriptionQuery: t.Object({
    Action: t.Literal('ModifyEventSubscription'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyEventSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyeventsubscriptionModel = {
  [k in keyof typeof ActionModifyeventsubscriptionModel]: UnwrapSchema<
    (typeof ActionModifyeventsubscriptionModel)[k]
  >
}
