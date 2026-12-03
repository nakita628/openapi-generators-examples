import { t, type UnwrapSchema } from 'elysia'

export const DocgenJobsModel = {
  getDocgenJobsIdV20250Params: t.Object({ job_id: t.String() }),
  getDocgenJobsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  getDocgenJobsV20250Query: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getDocgenJobsV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type DocgenJobsModel = {
  [k in keyof typeof DocgenJobsModel]: UnwrapSchema<(typeof DocgenJobsModel)[k]>
}
