import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/device/approve',
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.Optional(
          Type.String({
            description:
              'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
          }),
        ),
        client_secret: Type.Optional(
          Type.String({
            description:
              'The client secret. This value will be required if client authentication is enabled.',
          }),
        ),
        user_code: Type.Optional(Type.String({ description: 'The end-user verification code.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth2/device/user-code', (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth2/device/validate',
    tbValidator(
      'query',
      Type.Object({
        user_code: Type.Optional(Type.String()),
        client_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/device_authorize',
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.Optional(
          Type.String({
            description:
              'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
          }),
        ),
        client_secret: Type.Optional(
          Type.String({
            description:
              'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
          }),
        ),
        scope: Type.Optional(
          Type.String({
            description:
              "A space-delimited string of the requested scopes. Defaults to all scopes configured in the Application's OAuth configuration.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/introspect',
    tbValidator(
      'form',
      Type.Object({
        token: Type.Optional(
          Type.String({
            description:
              'The access token returned by this OAuth provider as the result of a successful client credentials grant.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token',
    tbValidator(
      'form',
      Type.Object({
        username: Type.Optional(
          Type.String({
            description:
              'The login identifier of the user. The login identifier can be either the email or the username.',
          }),
        ),
        password: Type.Optional(Type.String({ description: 'The user’s password.' })),
        client_id: Type.Optional(
          Type.String({
            description:
              'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate. This parameter is optional when the Authorization header is provided. This parameter is optional when Basic Authorization is used to authenticate this request.',
          }),
        ),
        client_secret: Type.Optional(
          Type.String({
            description:
              'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
          }),
        ),
        grant_type: Type.Optional(
          Type.String({
            description: 'The grant type to be used. This value must be set to password',
          }),
        ),
        scope: Type.Optional(
          Type.String({
            description:
              'This parameter is optional and if omitted, the same scope requested during the authorization request will be used. If provided the scopes must match those requested during the initial authorization request.',
          }),
        ),
        user_code: Type.Optional(
          Type.String({
            description:
              'The end-user verification code. This code is required if using this endpoint to approve the Device Authorization.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/userinfo', (c) => { throw new Error('Not implemented') })
