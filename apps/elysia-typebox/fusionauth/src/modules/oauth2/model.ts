import { t, type UnwrapSchema } from 'elysia'

export const Oauth2Model = {
  createDeviceApproveBody: t.Object({
    client_id: t.Optional(
      t.String({
        description:
          'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
      }),
    ),
    client_secret: t.Optional(
      t.String({
        description:
          'The client secret. This value will be required if client authentication is enabled.',
      }),
    ),
    user_code: t.Optional(t.String({ description: 'The end-user verification code.' })),
  }),
  retrieveDeviceValidateQuery: t.Object({
    user_code: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
  }),
  createDevice_authorizeBody: t.Object({
    client_id: t.Optional(
      t.String({
        description:
          'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
      }),
    ),
    client_secret: t.Optional(
      t.String({
        description:
          'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
      }),
    ),
    scope: t.Optional(
      t.String({
        description:
          "A space-delimited string of the requested scopes. Defaults to all scopes configured in the Application's OAuth configuration.",
      }),
    ),
  }),
  createIntrospectBody: t.Object({
    token: t.Optional(
      t.String({
        description:
          'The access token returned by this OAuth provider as the result of a successful client credentials grant.',
      }),
    ),
  }),
  createTokenBody: t.Object({
    username: t.Optional(
      t.String({
        description:
          'The login identifier of the user. The login identifier can be either the email or the username.',
      }),
    ),
    password: t.Optional(t.String({ description: 'The user’s password.' })),
    client_id: t.Optional(
      t.String({
        description:
          'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate. This parameter is optional when the Authorization header is provided. This parameter is optional when Basic Authorization is used to authenticate this request.',
      }),
    ),
    client_secret: t.Optional(
      t.String({
        description:
          'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
      }),
    ),
    grant_type: t.Optional(
      t.String({ description: 'The grant type to be used. This value must be set to password' }),
    ),
    scope: t.Optional(
      t.String({
        description:
          'This parameter is optional and if omitted, the same scope requested during the authorization request will be used. If provided the scopes must match those requested during the initial authorization request.',
      }),
    ),
    user_code: t.Optional(
      t.String({
        description:
          'The end-user verification code. This code is required if using this endpoint to approve the Device Authorization.',
      }),
    ),
  }),
} as const

export type Oauth2Model = { [k in keyof typeof Oauth2Model]: UnwrapSchema<(typeof Oauth2Model)[k]> }
