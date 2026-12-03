import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/device/approve',
    sValidator(
      'form',
      z.object({
        client_id: z
          .string()
          .meta({
            description:
              'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
          })
          .exactOptional(),
        client_secret: z
          .string()
          .meta({
            description:
              'The client secret. This value will be required if client authentication is enabled.',
          })
          .exactOptional(),
        user_code: z
          .string()
          .meta({ description: 'The end-user verification code.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth2/device/user-code', (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth2/device/validate',
    sValidator(
      'query',
      z.object({ user_code: z.string().exactOptional(), client_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/device_authorize',
    sValidator(
      'form',
      z.object({
        client_id: z
          .string()
          .meta({
            description:
              'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
          })
          .exactOptional(),
        client_secret: z
          .string()
          .meta({
            description:
              'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
          })
          .exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              "A space-delimited string of the requested scopes. Defaults to all scopes configured in the Application's OAuth configuration.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/introspect',
    sValidator(
      'form',
      z.object({
        token: z
          .string()
          .meta({
            description:
              'The access token returned by this OAuth provider as the result of a successful client credentials grant.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token',
    sValidator(
      'form',
      z.object({
        username: z
          .string()
          .meta({
            description:
              'The login identifier of the user. The login identifier can be either the email or the username.',
          })
          .exactOptional(),
        password: z.string().meta({ description: 'The user’s password.' }).exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate. This parameter is optional when the Authorization header is provided. This parameter is optional when Basic Authorization is used to authenticate this request.',
          })
          .exactOptional(),
        client_secret: z
          .string()
          .meta({
            description:
              'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
          })
          .exactOptional(),
        grant_type: z
          .string()
          .meta({ description: 'The grant type to be used. This value must be set to password' })
          .exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              'This parameter is optional and if omitted, the same scope requested during the authorization request will be used. If provided the scopes must match those requested during the initial authorization request.',
          })
          .exactOptional(),
        user_code: z
          .string()
          .meta({
            description:
              'The end-user verification code. This code is required if using this endpoint to approve the Device Authorization.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/userinfo', (c) => { throw new Error('Not implemented') })
