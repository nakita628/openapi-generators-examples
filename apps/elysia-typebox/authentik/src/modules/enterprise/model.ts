import { t, type UnwrapSchema } from 'elysia'
import { UsedBySchema } from '../../components/schemas'

export const EnterpriseModel = {
  enterprise_license_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  enterprise_license_retrieveParams: t.Object({ license_uuid: t.String({ format: 'uuid' }) }),
  enterprise_license_updateParams: t.Object({ license_uuid: t.String({ format: 'uuid' }) }),
  enterprise_license_destroyParams: t.Object({ license_uuid: t.String({ format: 'uuid' }) }),
  enterprise_license_partial_updateParams: t.Object({ license_uuid: t.String({ format: 'uuid' }) }),
  enterprise_license_used_by_listParams: t.Object({ license_uuid: t.String({ format: 'uuid' }) }),
  enterprise_license_used_by_listResponse200: t.Array(UsedBySchema),
  enterprise_license_summary_retrieveQuery: t.Object({
    cached: t.Optional(t.Boolean({ default: true })),
  }),
  enterprise_license_user_counts_retrieveQuery: t.Object({
    count_steps: t.Optional(t.Array(t.String({ minLength: 1 }), { maxItems: 20 })),
    end: t.Optional(t.Date()),
    start: t.Optional(t.Date()),
  }),
} as const

export type EnterpriseModel = {
  [k in keyof typeof EnterpriseModel]: UnwrapSchema<(typeof EnterpriseModel)[k]>
}
