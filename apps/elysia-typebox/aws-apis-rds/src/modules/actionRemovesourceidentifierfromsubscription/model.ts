import { t, type UnwrapSchema } from 'elysia'

export const ActionRemovesourceidentifierfromsubscriptionModel = {
  GET_RemoveSourceIdentifierFromSubscriptionQuery: t.Object({
    SubscriptionName: t.String(),
    SourceIdentifier: t.String(),
    Action: t.Literal('RemoveSourceIdentifierFromSubscription'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RemoveSourceIdentifierFromSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RemoveSourceIdentifierFromSubscriptionQuery: t.Object({
    Action: t.Literal('RemoveSourceIdentifierFromSubscription'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RemoveSourceIdentifierFromSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRemovesourceidentifierfromsubscriptionModel = {
  [k in keyof typeof ActionRemovesourceidentifierfromsubscriptionModel]: UnwrapSchema<
    (typeof ActionRemovesourceidentifierfromsubscriptionModel)[k]
  >
}
