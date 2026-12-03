import { t, type UnwrapSchema } from 'elysia'

export const StatementsModel = {
  getStatementsQuery: t.Object({
    accountId: t.Optional(t.String()),
    container: t.Optional(t.String()),
    fromDate: t.Optional(t.String()),
    isLatest: t.Optional(t.String()),
    status: t.Optional(t.String()),
  }),
} as const

export type StatementsModel = {
  [k in keyof typeof StatementsModel]: UnwrapSchema<(typeof StatementsModel)[k]>
}
