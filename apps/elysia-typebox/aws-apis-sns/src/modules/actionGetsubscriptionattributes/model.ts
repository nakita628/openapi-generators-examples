import { t, type UnwrapSchema } from 'elysia'

export const ActionGetsubscriptionattributesModel = {
  GET_GetSubscriptionAttributesQuery: t.Object({
    SubscriptionArn: t.String(),
    Action: t.Literal('GetSubscriptionAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_GetSubscriptionAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetSubscriptionAttributesQuery: t.Object({
    Action: t.Literal('GetSubscriptionAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_GetSubscriptionAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetsubscriptionattributesModel = {
  [k in keyof typeof ActionGetsubscriptionattributesModel]: UnwrapSchema<
    (typeof ActionGetsubscriptionattributesModel)[k]
  >
}
