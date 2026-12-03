import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({ grant_type: "'password' | 'refresh_token' | 'id_token' | 'pkce' | 'web3'" }),
  ),
  validator(
    'json',
    type({
      'refresh_token?': 'string',
      'password?': 'string',
      'email?': 'string.email',
      'phone?': 'string',
      'id_token?': 'string',
      'access_token?': type('string').describe(
        'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
      ),
      'nonce?': 'string',
      'provider?': "'google' | 'apple' | 'azure' | 'facebook' | 'keycloak'",
      'client_id?': 'string',
      'issuer?': type('string').describe(
        'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
      ),
      'gotrue_meta_security?': GoTrueSecuritySchema,
      'auth_code?': 'string.uuid',
      'code_verifier?': 'string',
      'message?': type('string').describe(
        'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
      ),
      'signature?': type('string').describe(
        'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
      ),
      'chain?': type("'solana' | 'ethereum'").describe(
        'What blockchain is the Web3 message and signature for.',
      ),
    }).describe(
      'For the refresh token flow, supply only `refresh_token`.\nFor the email/phone with password flow, supply `email`, `phone` and `password` with an optional `gotrue_meta_security`.\nFor the OIDC ID token flow, supply `id_token`, `nonce`, `provider`, `client_id`, `issuer` with an optional `gotrue_meta_security`.\nFor the Web3 flow, supply `message`, `signature`, and `chain`.',
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
