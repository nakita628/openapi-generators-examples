import { t, type UnwrapSchema } from 'elysia'

export const ShuttleSystemsModel = {
  getShuttleSystemsV20260Query: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getShuttleSystemsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postShuttleSystemsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  getShuttleSystemsIdV20260Params: t.Object({ shuttle_system_id: t.String() }),
  getShuttleSystemsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  putShuttleSystemsIdV20260Params: t.Object({ shuttle_system_id: t.String() }),
  putShuttleSystemsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  deleteShuttleSystemsIdV20260Params: t.Object({ shuttle_system_id: t.String() }),
  deleteShuttleSystemsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postShuttleSystemsIdIssueRegistrationTokenV20260Params: t.Object({
    shuttle_system_id: t.String(),
  }),
  postShuttleSystemsIdIssueRegistrationTokenV20260Headers: t.Object({
    'box-version': t.Literal('2026.0'),
  }),
} as const

export type ShuttleSystemsModel = {
  [k in keyof typeof ShuttleSystemsModel]: UnwrapSchema<(typeof ShuttleSystemsModel)[k]>
}
