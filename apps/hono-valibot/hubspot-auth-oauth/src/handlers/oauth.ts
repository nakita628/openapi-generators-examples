import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono()
  .post(
    '/oauth/2026-09/token',
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            assertion: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_assertion: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_assertion_type: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_id: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_secret: v.pipe(v.string(), v.metadata({ examples: [null] })),
            code: v.pipe(v.string(), v.metadata({ examples: [null] })),
            code_verifier: v.pipe(v.string(), v.metadata({ examples: [null] })),
            grant_type: v.pipe(
              v.picklist([
                'authorization_code',
                'client_credentials',
                'refresh_token',
                'urn:ietf:params:oauth:grant-type:jwt-bearer',
              ]),
              v.metadata({ examples: [null] }),
            ),
            redirect_uri: v.pipe(v.string(), v.metadata({ examples: [null] })),
            refresh_token: v.pipe(v.string(), v.metadata({ examples: [null] })),
            scope: v.pipe(v.string(), v.metadata({ examples: [null] })),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/introspect',
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            client_id: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_secret: v.pipe(v.string(), v.metadata({ examples: [null] })),
            token: v.pipe(v.string(), v.metadata({ examples: [null] })),
            token_type_hint: v.pipe(v.string(), v.metadata({ examples: [null] })),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/revoke',
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            client_id: v.pipe(v.string(), v.metadata({ examples: [null] })),
            client_secret: v.pipe(v.string(), v.metadata({ examples: [null] })),
            token: v.pipe(v.string(), v.metadata({ examples: [null] })),
            token_type_hint: v.pipe(v.string(), v.metadata({ examples: [null] })),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
