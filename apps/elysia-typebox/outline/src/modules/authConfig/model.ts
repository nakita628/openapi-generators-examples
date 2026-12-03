import { t, type UnwrapSchema } from 'elysia'

export const AuthConfigModel = {
  authConfigResponse200: t.Object({
    data: t.Optional(
      t.Object({
        name: t.Optional(t.String({ example: 'Acme Inc' })),
        hostname: t.Optional(t.String({ example: 'acme-inc.getoutline.com' })),
        services: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: 'slack' })),
              name: t.Optional(t.String({ example: 'Slack' })),
              authUrl: t.Optional(
                t.String({ example: 'https://acme-inc.getoutline.com/auth/slack' }),
              ),
            }),
          ),
        ),
      }),
    ),
  }),
  authConfigResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AuthConfigModel = {
  [k in keyof typeof AuthConfigModel]: UnwrapSchema<(typeof AuthConfigModel)[k]>
}
