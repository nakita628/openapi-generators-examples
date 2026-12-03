import { t, type UnwrapSchema } from 'elysia'

export const ShuttleReportsModel = {
  getShuttleReportsV20260Query: t.Object({
    run_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getShuttleReportsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postShuttleReportsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  getShuttleReportsIdV20260Params: t.Object({ shuttle_report_id: t.String() }),
  getShuttleReportsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type ShuttleReportsModel = {
  [k in keyof typeof ShuttleReportsModel]: UnwrapSchema<(typeof ShuttleReportsModel)[k]>
}
