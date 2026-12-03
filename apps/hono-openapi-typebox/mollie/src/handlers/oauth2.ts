import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OauthGrantTypeSchema,
  OauthTokenTypeHintSchema,
  _429RateLimitResponse,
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

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/tokens',
    describeRoute({
      security: [{ basicAuth: [] }],
      summary: 'Generate tokens',
      tags: ['OAuth API'],
      operationId: 'oauth-generate-tokens',
      description:
        "Exchange the authorization code you received from the [Authorize endpoint](oauth-authorize) for an 'access token'\nAPI credential, with which you can communicate with the Mollie API on behalf of the consenting merchant.\n\nThis endpoint can only be accessed using **OAuth client credentials**.",
      responses: {
        '200': {
          description: 'The newly generated access token and refresh token.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    access_token: Type.Optional(
                      Type.String({
                        description:
                          "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
                        examples: ['access_...'],
                      }),
                    ),
                    refresh_token: Type.Optional(
                      Type.String({
                        description:
                          'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
                        examples: ['refresh_...'],
                      }),
                    ),
                    expires_in: Type.Optional(
                      Type.Integer({
                        description:
                          'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
                        examples: [3600],
                      }),
                    ),
                    token_type: Type.Optional(
                      Type.String({
                        description:
                          'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
                        examples: ['bearer'],
                      }),
                    ),
                    scope: Type.Optional(
                      Type.String({
                        description:
                          'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
                        examples: ['payments.read'],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'oauth-generate-tokens': {
                  summary: 'The newly generated access token and refresh token',
                  value: {
                    access_token: 'access_46EUJ6x8jFJZZeAvhNH4JVey6qVpqR',
                    refresh_token: 'refresh_FS4xc3Mgci2xQ5s5DzaLXh3HhaTZOP',
                    expires_in: 3600,
                    token_type: 'bearer',
                    scope: 'payments.read organizations.read',
                  },
                },
              },
            },
          },
        },
        '429': _429RateLimitResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String(),
          'content-type': Type.Optional(Type.String()),
          'idempotency-key': Type.Optional(
            Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          grant_type: OauthGrantTypeSchema,
          code: Type.Optional(
            Type.String({
              description:
                'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
              examples: ['auth_...'],
            }),
          ),
          refresh_token: Type.Optional(
            Type.String({
              description:
                'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
              examples: ['refresh_...'],
            }),
          ),
          redirect_uri: Type.Optional(
            Type.String({
              description:
                'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
              examples: ['https://example.com/redirect'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth2/tokens',
    describeRoute({
      security: [{ basicAuth: [] }],
      summary: 'Revoke tokens',
      tags: ['OAuth API'],
      operationId: 'oauth-revoke-tokens',
      description:
        'Revoke an access token or refresh token. Once revoked, the token can no longer be used.\n\nRevoking a refresh token revokes all access tokens that were created using the same authorization.\n\nThis endpoint can only be accessed using **OAuth client credentials**.',
      responses: { '204': { description: 'An empty response.' }, '429': _429RateLimitResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String(),
          'content-type': Type.Optional(Type.String()),
          'idempotency-key': Type.Optional(
            Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          token_type_hint: OauthTokenTypeHintSchema,
          token: Type.String({
            description: 'The token you want to revoke.',
            examples: ['access_...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
