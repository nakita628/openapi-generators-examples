import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  postAuthInitBody: t.Form({
    client_id: t.Optional(t.String({ description: 'ID of the client' })),
    client_secret: t.Optional(t.String({ description: 'secret of the client' })),
  }),
  postAuthInitResponse200: t.Object({
    auth_token: t.String({ description: 'new token created for the new anonymous user' }),
    expires_in: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'duration in seconds of the token validity',
      }),
    ),
    type: t.String({ description: 'type of the token' }),
  }),
  postAuthJwtBody: t.Form({
    client_id: t.Optional(t.String({ description: 'id of the client' })),
    client_secret: t.Optional(t.String({ description: 'secret for the client' })),
    expire: t.Optional(
      t.BooleanString({
        description:
          'if set to True, the token will expire n minutes after its creation, n being the value of configuration key auth.default_token_expire (default: True)',
      }),
    ),
    id_user: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'user for whom the token has to be generated. If not supplied, a user will be created',
      }),
    ),
    scope: t.Optional(t.String({ description: 'scope requested for the token' })),
  }),
  postAuthJwtResponse200: t.Object({
    jwt_token: t.String({ description: 'the jwt token' }),
    payload: t.Object({}, { description: 'the payload contained in the jwt token' }),
  }),
  postAuthRenewBody: t.Form({
    client_id: t.String({ description: 'ID of the client' }),
    client_secret: t.String({ description: 'secret of the client' }),
    grant_type: t.Optional(t.String({ description: 'default is "client_credentials"' })),
    id_user: t.Integer({
      maximum: 9007199254740991,
      description: 'id of the user to generate a token for',
    }),
    revoke_previous: t.Optional(
      t.BooleanString({
        description: 'if true, all other permanent tokens for the user will be deleted',
      }),
    ),
  }),
  postAuthRenewResponse200: t.Object({
    access_token: t.String({ description: 'the access token transformed from the temporary one' }),
    token_type: t.String({ description: 'the access token type' }),
  }),
  postAuthTokenBody: t.Form({
    application: t.String({ description: 'application name' }),
    grant_type: t.Optional(
      t.String({
        description:
          'password when requesting a user token and client_credentials for a payment manage token (default: password)',
      }),
    ),
    password: t.String({ description: 'password' }),
    scope: t.Optional(t.String({ description: 'scope requested for the token' })),
    username: t.String({ description: 'username' }),
  }),
  postAuthTokenResponse200: t.Object({
    expires_in: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'duration in seconds of the token validity',
      }),
    ),
    scope: t.String({ description: 'the token scope' }),
    token: t.String({ description: 'the requested token' }),
  }),
  postAuthTokenAccessBody: t.Form({
    client_id: t.String({ description: 'ID of the client' }),
    client_secret: t.String({ description: 'secret of the client' }),
    code: t.String({ description: "user's temporary code" }),
    grant_type: t.Optional(t.String({ description: 'default is "authorization_code"' })),
    redirect_uri: t.Optional(t.String({ description: 'redirect uri used by user' })),
  }),
  postAuthTokenAccessResponse200: t.Object({
    access_token: t.String({ description: 'the access token transformed from the temporary one' }),
    token_type: t.String({ description: 'the access token type' }),
  }),
  getAuthTokenCodeResponse200: t.Object({
    access: t.String({ description: 'the reusability of a token (standard or single use)' }),
    code: t.String({ description: 'the temporary token' }),
    expires_in: t.Integer({
      maximum: 9007199254740991,
      description: 'duration in seconds of the token validity',
    }),
    type: t.Object({}, { description: 'the token type' }),
  }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
