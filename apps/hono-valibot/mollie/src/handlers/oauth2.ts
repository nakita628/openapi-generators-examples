import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OauthGrantTypeSchema, OauthTokenTypeHintSchema } from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/tokens',
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'content-type': v.optional(v.string()),
        'idempotency-key': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] })),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        grant_type: v.pipe(
          OauthGrantTypeSchema,
          v.description(
            'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
          ),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
            ),
            v.metadata({ examples: ['auth_...'] }),
          ),
        ),
        refresh_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
            ),
            v.metadata({ examples: ['refresh_...'] }),
          ),
        ),
        redirect_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
            ),
            v.metadata({ examples: ['https://example.com/redirect'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth2/tokens',
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'content-type': v.optional(v.string()),
        'idempotency-key': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] })),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        token_type_hint: v.pipe(
          OauthTokenTypeHintSchema,
          v.description('The type of token you want to revoke.'),
        ),
        token: v.pipe(
          v.string(),
          v.description('The token you want to revoke.'),
          v.metadata({ examples: ['access_...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
