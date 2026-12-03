import { t, type UnwrapSchema } from 'elysia'

export const DbaasSettingsOpensearchModel = {
  getDbaasSettingsOpensearchResponse200: t.Object({
    settings: t.Optional(
      t.Object({
        opensearch: t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'OpenSearch configuration values' },
          ),
        ),
      }),
    ),
  }),
} as const

export type DbaasSettingsOpensearchModel = {
  [k in keyof typeof DbaasSettingsOpensearchModel]: UnwrapSchema<
    (typeof DbaasSettingsOpensearchModel)[k]
  >
}
