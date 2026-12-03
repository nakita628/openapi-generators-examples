import { t, type UnwrapSchema } from 'elysia'

export const HubItemsModel = {
  getHubItemsV20250Query: t.Object({
    hub_id: t.String(),
    parent_id: t.Optional(t.String()),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getHubItemsV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type HubItemsModel = {
  [k in keyof typeof HubItemsModel]: UnwrapSchema<(typeof HubItemsModel)[k]>
}
