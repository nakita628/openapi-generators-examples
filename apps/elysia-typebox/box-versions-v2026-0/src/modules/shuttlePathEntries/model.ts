import { t, type UnwrapSchema } from 'elysia'

export const ShuttlePathEntriesModel = {
  getShuttlePathEntriesV20260Query: t.Object({
    job_id: t.String(),
    side: t.UnionEnum(['source', 'target'], { default: undefined }),
    path: t.Optional(t.String({ minLength: 1 })),
    path_id: t.Optional(t.String()),
    account_email: t.Optional(t.String()),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getShuttlePathEntriesV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type ShuttlePathEntriesModel = {
  [k in keyof typeof ShuttlePathEntriesModel]: UnwrapSchema<(typeof ShuttlePathEntriesModel)[k]>
}
