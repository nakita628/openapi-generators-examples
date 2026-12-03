import { t, type UnwrapSchema } from 'elysia'
import { DbaasIntegrationSettingsDatadogSchema } from '../../components/schemas'

export const DbaasExternalIntegrationSettingsDatadogModel = {
  getDbaasExternalIntegrationSettingsDatadogParams: t.Object({
    'integration-id': t.String({ format: 'uuid' }),
  }),
  getDbaasExternalIntegrationSettingsDatadogResponse200: t.Object({
    settings: t.Optional(DbaasIntegrationSettingsDatadogSchema),
  }),
  updateDbaasExternalIntegrationSettingsDatadogParams: t.Object({
    'integration-id': t.String({ format: 'uuid' }),
  }),
  updateDbaasExternalIntegrationSettingsDatadogBody: t.Object({
    settings: t.Optional(DbaasIntegrationSettingsDatadogSchema),
  }),
} as const

export type DbaasExternalIntegrationSettingsDatadogModel = {
  [k in keyof typeof DbaasExternalIntegrationSettingsDatadogModel]: UnwrapSchema<
    (typeof DbaasExternalIntegrationSettingsDatadogModel)[k]
  >
}
