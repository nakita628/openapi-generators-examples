import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  logoutOAuthBody: t.Object({ logout_token: t.String({ description: 'OAuth logout token' }) }),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
