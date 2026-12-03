import { t, type UnwrapSchema } from 'elysia'

export const EnterpriseHubsModel = {
  getEnterpriseHubsV20250Query: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String({ default: 'relevance' })),
    direction: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getEnterpriseHubsV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type EnterpriseHubsModel = {
  [k in keyof typeof EnterpriseHubsModel]: UnwrapSchema<(typeof EnterpriseHubsModel)[k]>
}
