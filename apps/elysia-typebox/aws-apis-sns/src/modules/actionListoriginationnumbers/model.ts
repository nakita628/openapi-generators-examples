import { t, type UnwrapSchema } from 'elysia'

export const ActionListoriginationnumbersModel = {
  GET_ListOriginationNumbersQuery: t.Object({
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 30 })),
    Action: t.Literal('ListOriginationNumbers'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_ListOriginationNumbersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListOriginationNumbersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListOriginationNumbers'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_ListOriginationNumbersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListoriginationnumbersModel = {
  [k in keyof typeof ActionListoriginationnumbersModel]: UnwrapSchema<
    (typeof ActionListoriginationnumbersModel)[k]
  >
}
