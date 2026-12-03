import { t, type UnwrapSchema } from 'elysia'

export const AiSessionsModel = {
  getAiSessionsV20260Query: t.Object({
    source: t.Literal('api'),
    marker: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['created_at', 'updated_at', 'name'], { default: 'updated_at' })),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 100 }),
    ),
    client_ids: t.Optional(t.Array(t.String())),
  }),
  getAiSessionsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  deleteAiSessionsIdV20260Params: t.Object({ ai_session_id: t.String() }),
  deleteAiSessionsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type AiSessionsModel = {
  [k in keyof typeof AiSessionsModel]: UnwrapSchema<(typeof AiSessionsModel)[k]>
}
