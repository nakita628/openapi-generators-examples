import { t, type UnwrapSchema } from 'elysia'

export const ActionSetsubscriptionattributesModel = {
  GET_SetSubscriptionAttributesQuery: t.Object({
    SubscriptionArn: t.String(),
    AttributeName: t.String(),
    AttributeValue: t.Optional(t.String()),
    Action: t.Literal('SetSubscriptionAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_SetSubscriptionAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetSubscriptionAttributesQuery: t.Object({
    Action: t.Literal('SetSubscriptionAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_SetSubscriptionAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetsubscriptionattributesModel = {
  [k in keyof typeof ActionSetsubscriptionattributesModel]: UnwrapSchema<
    (typeof ActionSetsubscriptionattributesModel)[k]
  >
}
