import { t, type UnwrapSchema } from 'elysia'

export const DbaasSettingsPgModel = {
  getDbaasSettingsPgResponse200: t.Object({
    settings: t.Optional(
      t.Object({
        pg: t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'postgresql.conf configuration values' },
          ),
        ),
        pglookout: t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'PGLookout settings' },
          ),
        ),
        pgbouncer: t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'PGBouncer connection pooling settings' },
          ),
        ),
        timescaledb: t.Optional(
          t.Object(
            {
              properties: t.Optional(t.Object({})),
              additionalProperties: t.Optional(t.Boolean()),
              type: t.Optional(t.String()),
              title: t.Optional(t.String()),
            },
            { description: 'TimescaleDB extension configuration values' },
          ),
        ),
      }),
    ),
  }),
} as const

export type DbaasSettingsPgModel = {
  [k in keyof typeof DbaasSettingsPgModel]: UnwrapSchema<(typeof DbaasSettingsPgModel)[k]>
}
