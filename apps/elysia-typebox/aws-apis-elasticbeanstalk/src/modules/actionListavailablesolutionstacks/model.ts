import { t, type UnwrapSchema } from 'elysia'

export const ActionListavailablesolutionstacksModel = {
  GET_ListAvailableSolutionStacksQuery: t.Object({
    Action: t.Literal('ListAvailableSolutionStacks'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ListAvailableSolutionStacksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListAvailableSolutionStacksQuery: t.Object({
    Action: t.Literal('ListAvailableSolutionStacks'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ListAvailableSolutionStacksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListavailablesolutionstacksModel = {
  [k in keyof typeof ActionListavailablesolutionstacksModel]: UnwrapSchema<
    (typeof ActionListavailablesolutionstacksModel)[k]
  >
}
