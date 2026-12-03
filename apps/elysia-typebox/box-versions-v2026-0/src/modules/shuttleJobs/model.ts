import { t, type UnwrapSchema } from 'elysia'

export const ShuttleJobsModel = {
  getShuttleJobsV20260Query: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getShuttleJobsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postShuttleJobsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  getShuttleJobsIdV20260Params: t.Object({ shuttle_job_id: t.String() }),
  getShuttleJobsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  putShuttleJobsIdV20260Params: t.Object({ shuttle_job_id: t.String() }),
  putShuttleJobsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  deleteShuttleJobsIdV20260Params: t.Object({ shuttle_job_id: t.String() }),
  deleteShuttleJobsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postShuttleJobsIdStartV20260Params: t.Object({ shuttle_job_id: t.String() }),
  postShuttleJobsIdStartV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postShuttleJobsIdStopV20260Params: t.Object({ shuttle_job_id: t.String() }),
  postShuttleJobsIdStopV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postShuttleJobsIdPrepareMigrationV20260Params: t.Object({ shuttle_job_id: t.String() }),
  postShuttleJobsIdPrepareMigrationV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type ShuttleJobsModel = {
  [k in keyof typeof ShuttleJobsModel]: UnwrapSchema<(typeof ShuttleJobsModel)[k]>
}
