import { t, type UnwrapSchema } from 'elysia'

export const ActionAddsourceidentifiertosubscriptionModel = {
  GET_AddSourceIdentifierToSubscriptionQuery: t.Object({
    SubscriptionName: t.String(),
    SourceIdentifier: t.String(),
    Action: t.Literal('AddSourceIdentifierToSubscription'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_AddSourceIdentifierToSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AddSourceIdentifierToSubscriptionQuery: t.Object({
    Action: t.Literal('AddSourceIdentifierToSubscription'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_AddSourceIdentifierToSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAddsourceidentifiertosubscriptionModel = {
  [k in keyof typeof ActionAddsourceidentifiertosubscriptionModel]: UnwrapSchema<
    (typeof ActionAddsourceidentifiertosubscriptionModel)[k]
  >
}
