import { t, type UnwrapSchema } from 'elysia'

export const ShuttleSubjectMappingsModel = {
  getShuttleSubjectMappingsV20260Query: t.Object({
    job_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getShuttleSubjectMappingsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postShuttleSubjectMappingsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  getShuttleSubjectMappingsIdV20260Params: t.Object({ shuttle_subject_mapping_id: t.String() }),
  getShuttleSubjectMappingsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  putShuttleSubjectMappingsIdV20260Params: t.Object({ shuttle_subject_mapping_id: t.String() }),
  putShuttleSubjectMappingsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  deleteShuttleSubjectMappingsIdV20260Params: t.Object({ shuttle_subject_mapping_id: t.String() }),
  deleteShuttleSubjectMappingsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type ShuttleSubjectMappingsModel = {
  [k in keyof typeof ShuttleSubjectMappingsModel]: UnwrapSchema<
    (typeof ShuttleSubjectMappingsModel)[k]
  >
}
