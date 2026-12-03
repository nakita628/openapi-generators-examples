import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GoTrueSecuritySchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  tbValidator(
    'query',
    Type.Object({
      grant_type: Type.Union([
        Type.Literal('password'),
        Type.Literal('refresh_token'),
        Type.Literal('id_token'),
        Type.Literal('pkce'),
        Type.Literal('web3'),
      ]),
    }),
  ),
  tbValidator(
    'json',
    Type.Object(
      {
        refresh_token: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
        email: Type.Optional(Type.String({ format: 'email' })),
        phone: Type.Optional(Type.String()),
        id_token: Type.Optional(Type.String()),
        access_token: Type.Optional(
          Type.String({
            description:
              'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
          }),
        ),
        nonce: Type.Optional(Type.String()),
        provider: Type.Optional(
          Type.Union([
            Type.Literal('google'),
            Type.Literal('apple'),
            Type.Literal('azure'),
            Type.Literal('facebook'),
            Type.Literal('keycloak'),
          ]),
        ),
        client_id: Type.Optional(Type.String()),
        issuer: Type.Optional(
          Type.String({
            description:
              'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
          }),
        ),
        gotrue_meta_security: Type.Optional(GoTrueSecuritySchema),
        auth_code: Type.Optional(Type.String({ format: 'uuid' })),
        code_verifier: Type.Optional(Type.String()),
        message: Type.Optional(
          Type.String({
            description:
              'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
          }),
        ),
        signature: Type.Optional(
          Type.String({
            description:
              'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
          }),
        ),
        chain: Type.Optional(
          Type.Union([Type.Literal('solana'), Type.Literal('ethereum')], {
            description: 'What blockchain is the Web3 message and signature for.',
            examples: ['solana'],
          }),
        ),
      },
      {
        description:
          'For the refresh token flow, supply only `refresh_token`.\nFor the email/phone with password flow, supply `email`, `phone` and `password` with an optional `gotrue_meta_security`.\nFor the OIDC ID token flow, supply `id_token`, `nonce`, `provider`, `client_id`, `issuer` with an optional `gotrue_meta_security`.\nFor the Web3 flow, supply `message`, `signature`, and `chain`.',
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
