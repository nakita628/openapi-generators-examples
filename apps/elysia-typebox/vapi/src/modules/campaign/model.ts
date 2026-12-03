import { t, type UnwrapSchema } from 'elysia'

export const CampaignModel = {
  CampaignController_findAllQuery: t.Object({
    id: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived'], {
        default: undefined,
      }),
    ),
    page: t.Optional(t.Number({ minimum: 1 })),
    sortOrder: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    sortBy: t.Optional(t.UnionEnum(['createdAt', 'duration', 'cost'], { default: undefined })),
    limit: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
    createdAtGt: t.Optional(t.Date()),
    createdAtLt: t.Optional(t.Date()),
    createdAtGe: t.Optional(t.Date()),
    createdAtLe: t.Optional(t.Date()),
    updatedAtGt: t.Optional(t.Date()),
    updatedAtLt: t.Optional(t.Date()),
    updatedAtGe: t.Optional(t.Date()),
    updatedAtLe: t.Optional(t.Date()),
  }),
  CampaignController_findOneParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  CampaignController_removeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  CampaignController_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type CampaignModel = {
  [k in keyof typeof CampaignModel]: UnwrapSchema<(typeof CampaignModel)[k]>
}
