import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OauthGrantTypeSchema,
  OauthTokenTypeHintSchema,
  _429RateLimitResponse,
} from '../components'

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
                z.object({
                  access_token: z
                    .string()
                    .meta({
                      description:
                        "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
                      examples: ['access_...'],
                    })
                    .exactOptional(),
                  refresh_token: z
                    .string()
                    .meta({
                      description:
                        'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
                      examples: ['refresh_...'],
                    })
                    .exactOptional(),
                  expires_in: z
                    .int()
                    .meta({
                      description:
                        'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
                      examples: [3600],
                    })
                    .exactOptional(),
                  token_type: z
                    .string()
                    .meta({
                      description:
                        'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
                      examples: ['bearer'],
                    })
                    .exactOptional(),
                  scope: z
                    .string()
                    .meta({
                      description:
                        'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
                      examples: ['payments.read'],
                    })
                    .exactOptional(),
                }),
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
      z.object({
        authorization: z.string(),
        'content-type': z.string().exactOptional(),
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        grant_type: OauthGrantTypeSchema.meta({
          description:
            'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
        }),
        code: z
          .string()
          .meta({
            description:
              'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
            examples: ['auth_...'],
          })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({
            description:
              'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
            examples: ['refresh_...'],
          })
          .exactOptional(),
        redirect_uri: z
          .string()
          .meta({
            description:
              'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
            examples: ['https://example.com/redirect'],
          })
          .exactOptional(),
      }),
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
      z.object({
        authorization: z.string(),
        'content-type': z.string().exactOptional(),
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        token_type_hint: OauthTokenTypeHintSchema.meta({
          description: 'The type of token you want to revoke.',
        }),
        token: z
          .string()
          .meta({ description: 'The token you want to revoke.', examples: ['access_...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
