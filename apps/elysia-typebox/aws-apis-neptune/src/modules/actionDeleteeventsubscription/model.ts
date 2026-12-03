import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteeventsubscriptionModel = {
  GET_DeleteEventSubscriptionQuery: t.Object({
    SubscriptionName: t.String(),
    Action: t.Literal('DeleteEventSubscription'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteEventSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteEventSubscriptionQuery: t.Object({
    Action: t.Literal('DeleteEventSubscription'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteEventSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteeventsubscriptionModel = {
  [k in keyof typeof ActionDeleteeventsubscriptionModel]: UnwrapSchema<
    (typeof ActionDeleteeventsubscriptionModel)[k]
  >
}
