import { t, type UnwrapSchema } from 'elysia'

export const PublicModel = {
  GetPublicInterstitialQuery: t.Object({
    frontendApi: t.Optional(t.String()),
    frontend_api: t.Optional(t.String()),
    publishable_key: t.Optional(t.String()),
    proxy_url: t.Optional(t.String()),
    domain: t.Optional(t.String()),
    sign_in_url: t.Optional(t.String()),
    use_domain_for_script: t.Optional(t.Boolean()),
  }),
} as const

export type PublicModel = { [k in keyof typeof PublicModel]: UnwrapSchema<(typeof PublicModel)[k]> }
