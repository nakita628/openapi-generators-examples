import { t, type UnwrapSchema } from 'elysia'
import { DbaasExternalIntegrationSchema } from '../../components/schemas'

export const DbaasExternalIntegrationsModel = {
  listDbaasExternalIntegrationsParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  listDbaasExternalIntegrationsResponse200: t.Object({
    'external-integrations': t.Optional(t.Array(DbaasExternalIntegrationSchema)),
  }),
} as const

export type DbaasExternalIntegrationsModel = {
  [k in keyof typeof DbaasExternalIntegrationsModel]: UnwrapSchema<
    (typeof DbaasExternalIntegrationsModel)[k]
  >
}
