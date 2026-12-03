import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono()
  .post(
    '/oauth/2026-09/token',
    sValidator(
      'form',
      z
        .object({
          assertion: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_assertion: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_assertion_type: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_id: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_secret: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          code: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          code_verifier: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          grant_type: z
            .enum([
              'authorization_code',
              'client_credentials',
              'refresh_token',
              'urn:ietf:params:oauth:grant-type:jwt-bearer',
            ])
            .meta({ examples: [null] })
            .exactOptional(),
          redirect_uri: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          refresh_token: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          scope: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/introspect',
    sValidator(
      'form',
      z
        .object({
          client_id: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_secret: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          token: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          token_type_hint: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/revoke',
    sValidator(
      'form',
      z
        .object({
          client_id: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          client_secret: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          token: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          token_type_hint: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
