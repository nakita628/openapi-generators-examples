import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  sValidator(
    'header',
    v.partial(v.object({ 'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)) })),
  ),
  sValidator(
    'form',
    v.object({
      client_id: v.pipe(
        v.pipe(v.string(), v.codePoints(36)),
        v.description('The Client ID of the OAuth client.\n'),
      ),
      client_secret: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(42)),
        v.description('The Client Secret that was displayed when the OAuth client was created.\n'),
      ),
      grant_type: v.pipe(
        v.literal('client_credentials'),
        v.description(
          'The OAuth grant type that will be used to generate the token. The value of this parameter must be `client_credentials`.\n',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
