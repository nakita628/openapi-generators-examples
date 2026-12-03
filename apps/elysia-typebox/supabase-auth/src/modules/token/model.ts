import { t, type UnwrapSchema } from 'elysia'
import { GoTrueSecuritySchema } from '../../components/schemas'

export const TokenModel = {
  postTokenQuery: t.Object({
    grant_type: t.UnionEnum(['password', 'refresh_token', 'id_token', 'pkce', 'web3'], {
      default: undefined,
    }),
  }),
  postTokenBody: t.Object(
    {
      refresh_token: t.Optional(t.String()),
      password: t.Optional(t.String()),
      email: t.Optional(t.String({ format: 'email' })),
      phone: t.Optional(t.String()),
      id_token: t.Optional(t.String()),
      access_token: t.Optional(
        t.String({
          description:
            'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
        }),
      ),
      nonce: t.Optional(t.String()),
      provider: t.Optional(
        t.UnionEnum(['google', 'apple', 'azure', 'facebook', 'keycloak'], { default: undefined }),
      ),
      client_id: t.Optional(t.String()),
      issuer: t.Optional(
        t.String({
          description:
            'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
        }),
      ),
      gotrue_meta_security: t.Optional(GoTrueSecuritySchema),
      auth_code: t.Optional(t.String({ format: 'uuid' })),
      code_verifier: t.Optional(t.String()),
      message: t.Optional(
        t.String({
          description:
            'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
        }),
      ),
      signature: t.Optional(
        t.String({
          description:
            'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
        }),
      ),
      chain: t.Optional(
        t.UnionEnum(['solana', 'ethereum'], {
          example: 'solana',
          description: 'What blockchain is the Web3 message and signature for.',
          default: undefined,
        }),
      ),
    },
    {
      description:
        'For the refresh token flow, supply only `refresh_token`.\nFor the email/phone with password flow, supply `email`, `phone` and `password` with an optional `gotrue_meta_security`.\nFor the OIDC ID token flow, supply `id_token`, `nonce`, `provider`, `client_id`, `issuer` with an optional `gotrue_meta_security`.\nFor the Web3 flow, supply `message`, `signature`, and `chain`.',
    },
  ),
  postTokenResponse429: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 429 })),
    msg: t.Optional(
      t.String({
        example: 'Too many requests. Please try again in a few seconds.',
        description:
          'A basic message describing the rate limit breach. Do not use as an error code identifier.',
      }),
    ),
  }),
} as const

export type TokenModel = { [k in keyof typeof TokenModel]: UnwrapSchema<(typeof TokenModel)[k]> }
