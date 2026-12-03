import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OauthGrantTypeSchema, OauthTokenTypeHintSchema } from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/tokens',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
