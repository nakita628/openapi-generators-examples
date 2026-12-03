import { t, type UnwrapSchema } from 'elysia'

export const QueryModel = {
  getQueryQuery: t.Object({
    q: t.String(),
    start: t.Optional(t.Number()),
    count: t.Optional(t.Number()),
    subdomains: t.Optional(t.String()),
    inUrlPrefixes: t.Optional(t.String()),
  }),
} as const

export type QueryModel = { [k in keyof typeof QueryModel]: UnwrapSchema<(typeof QueryModel)[k]> }
