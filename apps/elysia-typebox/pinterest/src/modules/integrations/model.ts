import { t, type UnwrapSchema } from 'elysia'
import { IntegrationRecordSchema } from '../../components/schemas'

export const IntegrationsModel = {
  integrationsGetListQuery: t.Object({
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  integrationsGetListResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(IntegrationRecordSchema),
  }),
  integrationsCommerceGetParams: t.Object({ external_business_id: t.String() }),
  integrationsCommerceDelParams: t.Object({ external_business_id: t.String() }),
  integrationsCommercePatchParams: t.Object({ external_business_id: t.String() }),
  integrationsGetByIdParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
} as const

export type IntegrationsModel = {
  [k in keyof typeof IntegrationsModel]: UnwrapSchema<(typeof IntegrationsModel)[k]>
}
