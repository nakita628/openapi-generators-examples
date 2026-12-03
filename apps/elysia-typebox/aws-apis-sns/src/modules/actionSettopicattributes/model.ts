import { t, type UnwrapSchema } from 'elysia'

export const ActionSettopicattributesModel = {
  GET_SetTopicAttributesQuery: t.Object({
    TopicArn: t.String(),
    AttributeName: t.String(),
    AttributeValue: t.Optional(t.String()),
    Action: t.Literal('SetTopicAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_SetTopicAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetTopicAttributesQuery: t.Object({
    Action: t.Literal('SetTopicAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_SetTopicAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSettopicattributesModel = {
  [k in keyof typeof ActionSettopicattributesModel]: UnwrapSchema<
    (typeof ActionSettopicattributesModel)[k]
  >
}
