import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GoTrueSecuritySchema,
  AccessTokenResponseSchemaSchema,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
  ForbiddenResponseResponse,
  InternalServerErrorResponseResponse,
} from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  describeRoute({
    summary: 'Issues access and refresh tokens based on grant type.',
    tags: ['auth'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description: 'An access and refresh token have been successfully issued.\n',
        content: { 'application/json': { schema: resolver(AccessTokenResponseSchemaSchema) } },
      },
      '400': BadRequestResponseResponse,
      '401': ForbiddenResponseResponse,
      '403': UnauthorizedResponseResponse,
      '429': RateLimitResponseResponse,
      '500': InternalServerErrorResponseResponse,
    },
  }),
  validator(
    'query',
    v.object({ grant_type: v.picklist(['password', 'refresh_token', 'id_token', 'pkce', 'web3']) }),
  ),
  validator(
    'json',
    v.pipe(
      v.partial(
        v.object({
          refresh_token: v.string(),
          password: v.string(),
          email: v.pipe(v.string(), v.email()),
          phone: v.string(),
          id_token: v.string(),
          access_token: v.pipe(
            v.string(),
            v.description(
              'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
            ),
          ),
          nonce: v.string(),
          provider: v.picklist(['google', 'apple', 'azure', 'facebook', 'keycloak']),
          client_id: v.string(),
          issuer: v.pipe(
            v.string(),
            v.description(
              'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
            ),
          ),
          gotrue_meta_security: GoTrueSecuritySchema,
          auth_code: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          code_verifier: v.string(),
          message: v.pipe(
            v.string(),
            v.description(
              'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
            ),
          ),
          signature: v.pipe(
            v.string(),
            v.description(
              'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
            ),
          ),
          chain: v.pipe(
            v.picklist(['solana', 'ethereum']),
            v.description('What blockchain is the Web3 message and signature for.'),
            v.metadata({ examples: ['solana'] }),
          ),
        }),
      ),
      v.description(
        'For the refresh token flow, supply only `refresh_token`.\nFor the email/phone with password flow, supply `email`, `phone` and `password` with an optional `gotrue_meta_security`.\nFor the OIDC ID token flow, supply `id_token`, `nonce`, `provider`, `client_id`, `issuer` with an optional `gotrue_meta_security`.\nFor the Web3 flow, supply `message`, `signature`, and `chain`.',
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
