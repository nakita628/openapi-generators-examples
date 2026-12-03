import { t, type UnwrapSchema } from 'elysia'

export const NamesModel = {
  getNamesAudit_candidatesQuery: t.Object({
    api_key: t.String({ default: 'DEMO_KEY' }),
    q: t.Array(t.String()),
  }),
  getNamesAudit_committeesQuery: t.Object({
    api_key: t.String({ default: 'DEMO_KEY' }),
    q: t.Array(t.String()),
  }),
  getNamesCandidatesQuery: t.Object({
    api_key: t.String({ default: 'DEMO_KEY' }),
    q: t.Array(t.String()),
  }),
  getNamesCommitteesQuery: t.Object({
    api_key: t.String({ default: 'DEMO_KEY' }),
    q: t.Array(t.String()),
  }),
} as const

export type NamesModel = { [k in keyof typeof NamesModel]: UnwrapSchema<(typeof NamesModel)[k]> }
