import { t, type UnwrapSchema } from 'elysia'

export const HubDocumentBlocksModel = {
  getHubDocumentBlocksV20250Query: t.Object({
    hub_id: t.String(),
    page_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getHubDocumentBlocksV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type HubDocumentBlocksModel = {
  [k in keyof typeof HubDocumentBlocksModel]: UnwrapSchema<(typeof HubDocumentBlocksModel)[k]>
}
