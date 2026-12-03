import { t, type UnwrapSchema } from 'elysia'

export const DbaasIntegrationSettingsModel = {
  listDbaasIntegrationSettingsParams: t.Object({
    'integration-type': t.String(),
    'source-type': t.String(),
    'dest-type': t.String(),
  }),
  listDbaasIntegrationSettingsResponse200: t.Object({
    settings: t.Optional(
      t.Object(
        {
          properties: t.Optional(t.Object({})),
          additionalProperties: t.Optional(t.Boolean()),
          type: t.Optional(t.String()),
          title: t.Optional(t.String()),
        },
        {
          description:
            'The JSON schema representing the settings for the given integration type, source, and destination service types.',
        },
      ),
    ),
  }),
} as const

export type DbaasIntegrationSettingsModel = {
  [k in keyof typeof DbaasIntegrationSettingsModel]: UnwrapSchema<
    (typeof DbaasIntegrationSettingsModel)[k]
  >
}
