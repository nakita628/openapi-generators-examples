import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GoTrueSecuritySchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  sValidator(
    'query',
    z.object({ grant_type: z.enum(['password', 'refresh_token', 'id_token', 'pkce', 'web3']) }),
  ),
  sValidator(
    'json',
    z
      .object({
        refresh_token: z.string().exactOptional(),
        password: z.string().exactOptional(),
        email: z.email().exactOptional(),
        phone: z.string().exactOptional(),
        id_token: z.string().exactOptional(),
        access_token: z
          .string()
          .meta({
            description:
              'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
          })
          .exactOptional(),
        nonce: z.string().exactOptional(),
        provider: z.enum(['google', 'apple', 'azure', 'facebook', 'keycloak']).exactOptional(),
        client_id: z.string().exactOptional(),
        issuer: z
          .string()
          .meta({
            description:
              'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
          })
          .exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
        auth_code: z.uuid().exactOptional(),
        code_verifier: z.string().exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
          })
          .exactOptional(),
        signature: z
          .string()
          .meta({
            description:
              'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
          })
          .exactOptional(),
        chain: z
          .enum(['solana', 'ethereum'])
          .meta({
            description: 'What blockchain is the Web3 message and signature for.',
            examples: ['solana'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'For the refresh token flow, supply only `refresh_token`.\nFor the email/phone with password flow, supply `email`, `phone` and `password` with an optional `gotrue_meta_security`.\nFor the OIDC ID token flow, supply `id_token`, `nonce`, `provider`, `client_id`, `issuer` with an optional `gotrue_meta_security`.\nFor the Web3 flow, supply `message`, `signature`, and `chain`.',
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
