import { t, type UnwrapSchema } from 'elysia'

export const HubDocumentPagesModel = {
  getHubDocumentPagesV20250Query: t.Object({
    hub_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getHubDocumentPagesV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type HubDocumentPagesModel = {
  [k in keyof typeof HubDocumentPagesModel]: UnwrapSchema<(typeof HubDocumentPagesModel)[k]>
}
