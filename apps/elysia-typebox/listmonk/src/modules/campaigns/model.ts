import { t, type UnwrapSchema } from 'elysia'
import {
  CampaignSchema,
  CampaignAnalyticsCountSchema,
  CampaignStatsSchema,
  CampaignUpdateSchema,
} from '../../components/schemas'

export const CampaignsModel = {
  getCampaignsQuery: t.Object({
    status: t.Optional(
      t.Array(t.UnionEnum(['scheduled', 'running', 'paused', 'cancelled'], { default: undefined })),
    ),
    no_body: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Number of items to return per page' }),
        t.Literal('all', { description: 'Return all results without pagination' }),
      ]),
    ),
    tags: t.Optional(t.Array(t.String())),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    order_by: t.Optional(
      t.UnionEnum(['name', 'status', 'created_at', 'updated_at'], { default: undefined }),
    ),
    query: t.Optional(t.String()),
  }),
  getCampaignsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        results: t.Optional(t.Array(CampaignSchema)),
        query: t.Optional(t.String()),
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  }),
  createCampaignResponse200: t.Object({ data: t.Optional(CampaignUpdateSchema) }),
  getCampaignByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getCampaignByIdQuery: t.Object({ no_body: t.Optional(t.Boolean()) }),
  getCampaignByIdResponse200: t.Object({ data: t.Optional(CampaignSchema) }),
  updateCampaignByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateCampaignByIdResponse200: t.Object({ data: t.Optional(CampaignUpdateSchema) }),
  deleteCampaignByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteCampaignByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  getRunningCampaignStatsQuery: t.Object({ campaign_id: t.Number() }),
  getRunningCampaignStatsResponse200: t.Object({ data: t.Optional(t.Array(CampaignStatsSchema)) }),
  getCampaignAnalyticsParams: t.Object({
    type: t.UnionEnum(['links', 'views', 'clicks', 'bounces'], { default: undefined }),
  }),
  getCampaignAnalyticsQuery: t.Object({ from: t.Date(), to: t.String(), id: t.String() }),
  getCampaignAnalyticsResponse200: t.Object({
    data: t.Optional(t.Array(CampaignAnalyticsCountSchema)),
  }),
  previewCampaignByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updatePreviewCampaignByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updatePreviewCampaignByIdBody: t.Object({
    template_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'template id' })),
    content_type: t.Optional(t.String({ description: 'content type' })),
    body: t.Optional(t.String({ description: 'template body' })),
  }),
  previewCampaignTextByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  previewCampaignTextByIdBody: t.Object({
    template_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'template id' })),
    content_type: t.Optional(t.String({ description: 'content type' })),
    body: t.Optional(t.String({ description: 'campaign body' })),
  }),
  updateCampaignStatusByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateCampaignStatusByIdBody: t.Object({
    status: t.Optional(
      t.UnionEnum(['scheduled', 'running', 'paused', 'cancelled'], { default: undefined }),
    ),
  }),
  updateCampaignStatusByIdResponse200: t.Object({ data: t.Optional(CampaignSchema) }),
  updateCampaignArchiveByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateCampaignArchiveByIdBody: t.Object({
    archive: t.Optional(t.Boolean()),
    archive_template_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    archive_meta: t.Optional(t.Object({})),
  }),
  updateCampaignArchiveByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  createCampaignContentByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  createCampaignContentByIdResponse200: t.Object({ data: t.Optional(t.String()) }),
  testCampaignByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  testCampaignByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
} as const

export type CampaignsModel = {
  [k in keyof typeof CampaignsModel]: UnwrapSchema<(typeof CampaignsModel)[k]>
}
