import { t, type UnwrapSchema } from 'elysia'

export const ShuttleRunsModel = {
  getShuttleRunsV20260Query: t.Object({
    job_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getShuttleRunsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  getShuttleRunsIdV20260Params: t.Object({ shuttle_run_id: t.String() }),
  getShuttleRunsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type ShuttleRunsModel = {
  [k in keyof typeof ShuttleRunsModel]: UnwrapSchema<(typeof ShuttleRunsModel)[k]>
}
