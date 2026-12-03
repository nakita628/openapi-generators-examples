import { t, type UnwrapSchema } from 'elysia'

export const InfoModel = {
  infoResponse200: t.Object({
    authenticators: t.Optional(
      t.Object({
        configured: t.Optional(t.Array(t.String())),
        enabled: t.Optional(t.Array(t.String())),
        installed: t.Optional(t.Array(t.String())),
      }),
    ),
    configuration: t.Optional(t.Object({})),
    container: t.Optional(t.String()),
    release: t.Optional(t.String()),
    role: t.Optional(t.String()),
    services: t.Optional(t.Object({})),
    version: t.Optional(t.String()),
  }),
} as const

export type InfoModel = { [k in keyof typeof InfoModel]: UnwrapSchema<(typeof InfoModel)[k]> }
