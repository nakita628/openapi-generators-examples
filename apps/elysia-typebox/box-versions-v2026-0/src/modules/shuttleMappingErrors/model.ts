import { t, type UnwrapSchema } from 'elysia'

export const ShuttleMappingErrorsModel = {
  getShuttleMappingErrorsV20260Query: t.Object({
    job_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getShuttleMappingErrorsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type ShuttleMappingErrorsModel = {
  [k in keyof typeof ShuttleMappingErrorsModel]: UnwrapSchema<(typeof ShuttleMappingErrorsModel)[k]>
}
