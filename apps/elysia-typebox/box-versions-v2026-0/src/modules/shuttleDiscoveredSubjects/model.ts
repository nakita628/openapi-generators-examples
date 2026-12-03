import { t, type UnwrapSchema } from 'elysia'

export const ShuttleDiscoveredSubjectsModel = {
  getShuttleDiscoveredSubjectsV20260Query: t.Object({
    job_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getShuttleDiscoveredSubjectsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type ShuttleDiscoveredSubjectsModel = {
  [k in keyof typeof ShuttleDiscoveredSubjectsModel]: UnwrapSchema<
    (typeof ShuttleDiscoveredSubjectsModel)[k]
  >
}
