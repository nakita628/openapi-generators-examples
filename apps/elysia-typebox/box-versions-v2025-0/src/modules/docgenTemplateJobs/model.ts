import { t, type UnwrapSchema } from 'elysia'

export const DocgenTemplateJobsModel = {
  getDocgenTemplateJobsIdV20250Params: t.Object({ template_id: t.String() }),
  getDocgenTemplateJobsIdV20250Query: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getDocgenTemplateJobsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type DocgenTemplateJobsModel = {
  [k in keyof typeof DocgenTemplateJobsModel]: UnwrapSchema<(typeof DocgenTemplateJobsModel)[k]>
}
