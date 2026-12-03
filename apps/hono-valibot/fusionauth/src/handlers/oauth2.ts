import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/device/approve',
    sValidator(
      'form',
      v.partial(
        v.object({
          client_id: v.pipe(
            v.string(),
            v.description(
              'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
            ),
          ),
          client_secret: v.pipe(
            v.string(),
            v.description(
              'The client secret. This value will be required if client authentication is enabled.',
            ),
          ),
          user_code: v.pipe(v.string(), v.description('The end-user verification code.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth2/device/user-code', (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth2/device/validate',
    sValidator('query', v.partial(v.object({ user_code: v.string(), client_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/device_authorize',
    sValidator(
      'form',
      v.partial(
        v.object({
          client_id: v.pipe(
            v.string(),
            v.description(
              'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
            ),
          ),
          client_secret: v.pipe(
            v.string(),
            v.description(
              'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
            ),
          ),
          scope: v.pipe(
            v.string(),
            v.description(
              "A space-delimited string of the requested scopes. Defaults to all scopes configured in the Application's OAuth configuration.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/introspect',
    sValidator(
      'form',
      v.partial(
        v.object({
          token: v.pipe(
            v.string(),
            v.description(
              'The access token returned by this OAuth provider as the result of a successful client credentials grant.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token',
    sValidator(
      'form',
      v.partial(
        v.object({
          username: v.pipe(
            v.string(),
            v.description(
              'The login identifier of the user. The login identifier can be either the email or the username.',
            ),
          ),
          password: v.pipe(v.string(), v.description('The user’s password.')),
          client_id: v.pipe(
            v.string(),
            v.description(
              'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate. This parameter is optional when the Authorization header is provided. This parameter is optional when Basic Authorization is used to authenticate this request.',
            ),
          ),
          client_secret: v.pipe(
            v.string(),
            v.description(
              'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
            ),
          ),
          grant_type: v.pipe(
            v.string(),
            v.description('The grant type to be used. This value must be set to password'),
          ),
          scope: v.pipe(
            v.string(),
            v.description(
              'This parameter is optional and if omitted, the same scope requested during the authorization request will be used. If provided the scopes must match those requested during the initial authorization request.',
            ),
          ),
          user_code: v.pipe(
            v.string(),
            v.description(
              'The end-user verification code. This code is required if using this endpoint to approve the Device Authorization.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/userinfo', (c) => { throw new Error('Not implemented') })
