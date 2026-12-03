import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  putUserBody: t.Object({
    email: t.Optional(t.String({ format: 'email' })),
    phone: t.Optional(t.String()),
    password: t.Optional(t.String()),
    nonce: t.Optional(t.String()),
    data: t.Optional(t.Object({})),
    app_metadata: t.Optional(t.Object({})),
    channel: t.Optional(t.UnionEnum(['sms', 'whatsapp'], { default: undefined })),
  }),
  putUserResponse429: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 429 })),
    msg: t.Optional(
      t.String({
        example: 'Too many requests. Please try again in a few seconds.',
        description:
          'A basic message describing the rate limit breach. Do not use as an error code identifier.',
      }),
    ),
  }),
  getUserIdentitiesAuthorizeQuery: t.Object({
    provider: t.String({ pattern: '^[a-zA-Z0-9]+$' }),
    scopes: t.String({ pattern: '[^ ]+( +[^ ]+)*' }),
    redirect_to: t.Optional(t.String({ format: 'uri' })),
    code_challenge_method: t.Optional(t.UnionEnum(['plain', 's256'], { default: undefined })),
  }),
  deleteUserIdentitiesByIdentityIdParams: t.Object({ identityId: t.String({ format: 'uuid' }) }),
  deleteUserIdentitiesByIdentityIdResponse200: t.Object({}),
  getUserOauthGrantsResponse200: t.Array(
    t.Object({
      client: t.Optional(
        t.Object(
          {
            id: t.Optional(t.String({ format: 'uuid', description: 'Unique client identifier' })),
            name: t.Optional(
              t.String({ description: 'Human-readable name of the client application' }),
            ),
            uri: t.Optional(
              t.String({ format: 'uri', description: "URL of the client application's homepage" }),
            ),
            logo_uri: t.Optional(
              t.String({ format: 'uri', description: "URL of the client application's logo" }),
            ),
          },
          { description: 'OAuth client details' },
        ),
      ),
      scopes: t.Optional(
        t.Array(t.String(), { description: 'List of scopes granted to this client' }),
      ),
      granted_at: t.Optional(t.Date({ description: 'Timestamp when grant was authorized' })),
    }),
  ),
  deleteUserOauthGrantsQuery: t.Object({ client_id: t.String({ format: 'uuid' }) }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
