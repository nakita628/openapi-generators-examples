import { t, type UnwrapSchema } from 'elysia'

export const ActionGettopicattributesModel = {
  GET_GetTopicAttributesQuery: t.Object({
    TopicArn: t.String(),
    Action: t.Literal('GetTopicAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_GetTopicAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetTopicAttributesQuery: t.Object({
    Action: t.Literal('GetTopicAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_GetTopicAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGettopicattributesModel = {
  [k in keyof typeof ActionGettopicattributesModel]: UnwrapSchema<
    (typeof ActionGettopicattributesModel)[k]
  >
}
