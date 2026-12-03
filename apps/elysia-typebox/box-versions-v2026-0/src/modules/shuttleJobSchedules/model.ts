import { t, type UnwrapSchema } from 'elysia'

export const ShuttleJobSchedulesModel = {
  getShuttleJobSchedulesV20260Query: t.Object({
    job_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getShuttleJobSchedulesV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postShuttleJobSchedulesV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  getShuttleJobSchedulesIdV20260Params: t.Object({ shuttle_job_schedule_id: t.String() }),
  getShuttleJobSchedulesIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  putShuttleJobSchedulesIdV20260Params: t.Object({ shuttle_job_schedule_id: t.String() }),
  putShuttleJobSchedulesIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  deleteShuttleJobSchedulesIdV20260Params: t.Object({ shuttle_job_schedule_id: t.String() }),
  deleteShuttleJobSchedulesIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type ShuttleJobSchedulesModel = {
  [k in keyof typeof ShuttleJobSchedulesModel]: UnwrapSchema<(typeof ShuttleJobSchedulesModel)[k]>
}
