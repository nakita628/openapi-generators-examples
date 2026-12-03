import { t, type UnwrapSchema } from 'elysia'

export const ActionListsubscriptionsbytopicModel = {
  GET_ListSubscriptionsByTopicQuery: t.Object({
    TopicArn: t.String(),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListSubscriptionsByTopic'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_ListSubscriptionsByTopicHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListSubscriptionsByTopicQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListSubscriptionsByTopic'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_ListSubscriptionsByTopicHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListsubscriptionsbytopicModel = {
  [k in keyof typeof ActionListsubscriptionsbytopicModel]: UnwrapSchema<
    (typeof ActionListsubscriptionsbytopicModel)[k]
  >
}
