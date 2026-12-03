import { t, type UnwrapSchema } from 'elysia'

export const DbaasSettingsThanosModel = {
  getDbaasSettingsThanosResponse200: t.Object({
    settings: t.Optional(
      t.Object({
        thanos: t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'Thanos configuration values' },
          ),
        ),
      }),
    ),
  }),
} as const

export type DbaasSettingsThanosModel = {
  [k in keyof typeof DbaasSettingsThanosModel]: UnwrapSchema<(typeof DbaasSettingsThanosModel)[k]>
}
