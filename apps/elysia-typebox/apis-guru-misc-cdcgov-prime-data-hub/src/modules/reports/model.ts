import { t, type UnwrapSchema } from 'elysia'

export const ReportsModel = {
  postReportsQuery: t.Object({
    client: t.String(),
    option: t.Optional(
      t.UnionEnum(
        ['ValidatePayload', 'CheckConnections', 'SendImmediately', 'SkipSend', 'SkipInvalidItems'],
        { default: undefined },
      ),
    ),
    default: t.Optional(t.Array(t.String())),
    routeTo: t.Optional(t.Array(t.String())),
  }),
} as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
