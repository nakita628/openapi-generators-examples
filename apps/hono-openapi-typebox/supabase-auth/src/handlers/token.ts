import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GoTrueSecuritySchema,
  AccessTokenResponseSchemaSchema,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
  ForbiddenResponseResponse,
  InternalServerErrorResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const tokenHandler = new Hono().post(
  '/token',
  describeRoute({
    summary: 'Issues access and refresh tokens based on grant type.',
    tags: ['auth'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description: 'An access and refresh token have been successfully issued.\n',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AccessTokenResponseSchemaSchema)),
          },
        },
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
    toStandardSchemaV1(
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
  ),
  validator(
    'json',
    toStandardSchemaV1(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
