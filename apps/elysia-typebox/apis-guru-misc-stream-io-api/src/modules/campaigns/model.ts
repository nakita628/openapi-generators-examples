import { t, type UnwrapSchema } from 'elysia'
import { QueryCampaignsRequestSchema } from '../../components/schemas'

export const CampaignsModel = {
  QueryCampaignsQuery: t.Object({ payload: t.Optional(QueryCampaignsRequestSchema) }),
  UpdateCampaignParams: t.Object({ id: t.String({ writeOnly: true }) }),
  DeleteCampaignParams: t.Object({ id: t.String({ writeOnly: true }) }),
  DeleteCampaignQuery: t.Object({ recipients: t.Optional(t.Boolean({ writeOnly: true })) }),
  ResumeCampaignParams: t.Object({ id: t.String({ writeOnly: true }) }),
  ScheduleCampaignParams: t.Object({ id: t.String({ writeOnly: true }) }),
  StopCampaignParams: t.Object({ id: t.String({ writeOnly: true }) }),
  TestCampaignParams: t.Object({ id: t.String({ writeOnly: true }) }),
} as const

export type CampaignsModel = {
  [k in keyof typeof CampaignsModel]: UnwrapSchema<(typeof CampaignsModel)[k]>
}
