import { t, type UnwrapSchema } from 'elysia'

export const HubsModel = {
  getHubsV20250Query: t.Object({
    query: t.Optional(t.String()),
    scope: t.Optional(t.String({ default: 'all' })),
    sort: t.Optional(t.String({ default: 'relevance' })),
    direction: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getHubsV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  postHubsV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  getHubsIdV20250Params: t.Object({ hub_id: t.String() }),
  getHubsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  putHubsIdV20250Params: t.Object({ hub_id: t.String() }),
  putHubsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  deleteHubsIdV20250Params: t.Object({ hub_id: t.String() }),
  deleteHubsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  postHubsIdCopyV20250Params: t.Object({ hub_id: t.String() }),
  postHubsIdCopyV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  postHubsIdManageItemsV20250Params: t.Object({ hub_id: t.String() }),
  postHubsIdManageItemsV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type HubsModel = { [k in keyof typeof HubsModel]: UnwrapSchema<(typeof HubsModel)[k]> }
