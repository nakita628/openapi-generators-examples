import { t, type UnwrapSchema } from 'elysia'

export const DbaasSettingsClickhouseModel = {
  getDbaasSettingsClickhouseResponse200: t.Object({
    settings: t.Optional(
      t.Object({
        clickhouse: t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'ClickHouse configuration values' },
          ),
        ),
      }),
    ),
  }),
} as const

export type DbaasSettingsClickhouseModel = {
  [k in keyof typeof DbaasSettingsClickhouseModel]: UnwrapSchema<
    (typeof DbaasSettingsClickhouseModel)[k]
  >
}
