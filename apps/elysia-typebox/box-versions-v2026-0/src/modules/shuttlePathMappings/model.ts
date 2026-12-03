import { t, type UnwrapSchema } from 'elysia'

export const ShuttlePathMappingsModel = {
  getShuttlePathMappingsV20260Query: t.Object({
    job_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getShuttlePathMappingsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postShuttlePathMappingsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  getShuttlePathMappingsIdV20260Params: t.Object({ shuttle_path_mapping_id: t.String() }),
  getShuttlePathMappingsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  putShuttlePathMappingsIdV20260Params: t.Object({ shuttle_path_mapping_id: t.String() }),
  putShuttlePathMappingsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  deleteShuttlePathMappingsIdV20260Params: t.Object({ shuttle_path_mapping_id: t.String() }),
  deleteShuttlePathMappingsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type ShuttlePathMappingsModel = {
  [k in keyof typeof ShuttlePathMappingsModel]: UnwrapSchema<(typeof ShuttlePathMappingsModel)[k]>
}
