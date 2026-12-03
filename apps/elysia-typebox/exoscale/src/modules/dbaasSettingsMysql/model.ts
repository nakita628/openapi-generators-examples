import { t, type UnwrapSchema } from 'elysia'

export const DbaasSettingsMysqlModel = {
  getDbaasSettingsMysqlResponse200: t.Object({
    settings: t.Optional(
      t.Object({
        mysql: t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'mysql.conf configuration values' },
          ),
        ),
      }),
    ),
  }),
} as const

export type DbaasSettingsMysqlModel = {
  [k in keyof typeof DbaasSettingsMysqlModel]: UnwrapSchema<(typeof DbaasSettingsMysqlModel)[k]>
}
