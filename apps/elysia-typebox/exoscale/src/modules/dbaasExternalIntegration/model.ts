import { t, type UnwrapSchema } from 'elysia'

export const DbaasExternalIntegrationModel = {
  getDbaasExternalIntegrationParams: t.Object({ 'integration-id': t.String({ format: 'uuid' }) }),
} as const

export type DbaasExternalIntegrationModel = {
  [k in keyof typeof DbaasExternalIntegrationModel]: UnwrapSchema<
    (typeof DbaasExternalIntegrationModel)[k]
  >
}
