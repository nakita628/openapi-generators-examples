import { t, type UnwrapSchema } from 'elysia'

export const ActionListtopicsModel = {
  GET_ListTopicsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListTopics'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_ListTopicsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListTopicsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListTopics'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_ListTopicsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListtopicsModel = {
  [k in keyof typeof ActionListtopicsModel]: UnwrapSchema<(typeof ActionListtopicsModel)[k]>
}
