import { t, type UnwrapSchema } from 'elysia'

export const CampaignsModel = {
  campaignAnalyticsQuery: t.Object({
    campaign_id: t.Optional(t.String({ example: '{{campaign_identifier}}' })),
    length: t.Optional(t.String({ example: '7' })),
    ending_at: t.Optional(t.String({ example: '2020-06-28T23:59:59-5:00' })),
  }),
  campaignDetailsQuery: t.Object({
    campaign_id: t.Optional(t.String({ example: '{{campaign_identifier}}' })),
  }),
  campaignListQuery: t.Object({
    page: t.Optional(t.String({ example: '0' })),
    include_archived: t.Optional(t.String({ example: 'false' })),
    sort_direction: t.Optional(t.String({ example: 'desc' })),
    'last_edit.time[gt]': t.Optional(t.String({ example: '2020-06-28T23:59:59-5:00' })),
  }),
} as const

export type CampaignsModel = {
  [k in keyof typeof CampaignsModel]: UnwrapSchema<(typeof CampaignsModel)[k]>
}
