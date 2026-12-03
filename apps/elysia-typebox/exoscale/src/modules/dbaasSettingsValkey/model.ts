import { t, type UnwrapSchema } from 'elysia'

export const DbaasSettingsValkeyModel = {
  getDbaasSettingsValkeyResponse200: t.Object({
    settings: t.Optional(
      t.Object({
        valkey: t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'Valkey configuration values' },
          ),
        ),
      }),
    ),
  }),
} as const

export type DbaasSettingsValkeyModel = {
  [k in keyof typeof DbaasSettingsValkeyModel]: UnwrapSchema<(typeof DbaasSettingsValkeyModel)[k]>
}
