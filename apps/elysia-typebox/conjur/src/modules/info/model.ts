import { t, type UnwrapSchema } from 'elysia'

export const InfoModel = {
  infoResponse200: t.Object({
    authenticators: t.Optional(
      t.Object({
        installed: t.Optional(t.Array(t.String())),
        configured: t.Optional(t.Array(t.String())),
        enabled: t.Optional(t.Array(t.String())),
      }),
    ),
    configuration: t.Optional(t.Object({})),
    role: t.Optional(t.String()),
    container: t.Optional(t.String()),
    release: t.Optional(t.String()),
    version: t.Optional(t.String()),
    services: t.Optional(t.Object({})),
  }),
} as const

export type InfoModel = { [k in keyof typeof InfoModel]: UnwrapSchema<(typeof InfoModel)[k]> }
