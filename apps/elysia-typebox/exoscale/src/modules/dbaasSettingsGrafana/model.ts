import { t, type UnwrapSchema } from 'elysia'

export const DbaasSettingsGrafanaModel = {
  getDbaasSettingsGrafanaResponse200: t.Object({
    settings: t.Optional(
      t.Object({
        grafana: t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'Grafana configuration values' },
          ),
        ),
      }),
    ),
  }),
} as const

export type DbaasSettingsGrafanaModel = {
  [k in keyof typeof DbaasSettingsGrafanaModel]: UnwrapSchema<(typeof DbaasSettingsGrafanaModel)[k]>
}
