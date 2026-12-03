import { t, type UnwrapSchema } from 'elysia'

export const ActionListsubscriptionsModel = {
  GET_ListSubscriptionsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListSubscriptions'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_ListSubscriptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListSubscriptionsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListSubscriptions'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_ListSubscriptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListsubscriptionsModel = {
  [k in keyof typeof ActionListsubscriptionsModel]: UnwrapSchema<
    (typeof ActionListsubscriptionsModel)[k]
  >
}
