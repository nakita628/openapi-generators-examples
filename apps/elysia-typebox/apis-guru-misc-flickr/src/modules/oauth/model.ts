import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  getAccessTokenQuery: t.Object({
    oauth_consumer_key: t.String(),
    oauth_nonce: t.String(),
    oauth_timestamp: t.String({ pattern: '^[0-9]+$' }),
    oauth_signature_method: t.String(),
    oauth_version: t.String(),
    oauth_signature: t.String(),
    oauth_verifier: t.String(),
    oauth_token: t.String(),
  }),
  getAccessTokenResponse200: t.String(),
  getRequestTokenQuery: t.Object({
    oauth_consumer_key: t.String(),
    oauth_nonce: t.String(),
    oauth_timestamp: t.String({ pattern: '^[0-9]+$' }),
    oauth_signature_method: t.String(),
    oauth_version: t.String(),
    oauth_signature: t.String(),
    oauth_callback: t.String({ pattern: '^http.*$' }),
  }),
  getRequestTokenResponse200: t.String(),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
