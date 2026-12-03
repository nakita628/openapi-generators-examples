import { t, type UnwrapSchema } from 'elysia'

export const HubCollaborationsModel = {
  getHubCollaborationsV20250Query: t.Object({
    hub_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getHubCollaborationsV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  postHubCollaborationsV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  getHubCollaborationsIdV20250Params: t.Object({ hub_collaboration_id: t.String() }),
  getHubCollaborationsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  putHubCollaborationsIdV20250Params: t.Object({ hub_collaboration_id: t.String() }),
  putHubCollaborationsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  deleteHubCollaborationsIdV20250Params: t.Object({ hub_collaboration_id: t.String() }),
  deleteHubCollaborationsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type HubCollaborationsModel = {
  [k in keyof typeof HubCollaborationsModel]: UnwrapSchema<(typeof HubCollaborationsModel)[k]>
}
