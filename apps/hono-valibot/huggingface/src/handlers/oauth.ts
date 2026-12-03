import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono()
  .post(
    '/oauth/register',
    sValidator(
      'json',
      v.partial(
        v.object({
          redirect_uris: v.array(v.pipe(v.string(), v.url())),
          client_name: v.string(),
          client_uri: v.pipe(v.string(), v.url()),
          logo_uri: v.pipe(v.string(), v.url()),
          scope: v.string(),
          contacts: v.array(v.string()),
          token_endpoint_auth_method: v.picklist([
            'client_secret_basic',
            'none',
            'client_secret_post',
          ]),
          software_id: v.string(),
          software_version: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device',
    sValidator(
      'json',
      v.pipe(
        v.object({ client_id: v.string(), scope: v.optional(v.string()) }),
        v.description(
          'Initiate device authorization as per https://datatracker.ietf.org/doc/html/rfc8628#section-3.1',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/userinfo', (c) => { throw new Error('Not implemented') })
  .post('/oauth/userinfo', (c) => { throw new Error('Not implemented') })
