import { t, type UnwrapSchema } from 'elysia'

export const ActionConfirmsubscriptionModel = {
  GET_ConfirmSubscriptionQuery: t.Object({
    TopicArn: t.String(),
    Token: t.String(),
    AuthenticateOnUnsubscribe: t.Optional(t.String()),
    Action: t.Literal('ConfirmSubscription'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_ConfirmSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ConfirmSubscriptionQuery: t.Object({
    Action: t.Literal('ConfirmSubscription'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_ConfirmSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionConfirmsubscriptionModel = {
  [k in keyof typeof ActionConfirmsubscriptionModel]: UnwrapSchema<
    (typeof ActionConfirmsubscriptionModel)[k]
  >
}
