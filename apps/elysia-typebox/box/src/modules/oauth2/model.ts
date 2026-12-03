import { t, type UnwrapSchema } from 'elysia'

export const Oauth2Model = {
  post_oauth2_tokenBody: t.Object(
    {
      grant_type: t.UnionEnum(
        [
          'authorization_code',
          'refresh_token',
          'client_credentials',
          'urn:ietf:params:oauth:grant-type:jwt-bearer',
          'urn:ietf:params:oauth:grant-type:token-exchange',
        ],
        {
          example: 'authorization_code',
          description:
            'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
          default: undefined,
        },
      ),
      client_id: t.Optional(
        t.String({
          example: 'ly1nj6n11vionaie65emwzk575hnnmrk',
          description:
            'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        }),
      ),
      client_secret: t.Optional(
        t.String({
          example: 'hOzsTeFlT6ko0dme22uGbQal04SBPYc1',
          description:
            'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        }),
      ),
      code: t.Optional(
        t.String({
          example: 'n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW',
          description:
            'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
        }),
      ),
      refresh_token: t.Optional(
        t.String({
          example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
          description:
            'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
        }),
      ),
      assertion: t.Optional(
        t.String({
          example: 'xxxxx.yyyyy.zzzzz',
          description:
            'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
        }),
      ),
      subject_token: t.Optional(
        t.String({
          example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
          description:
            'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        }),
      ),
      subject_token_type: t.Optional(
        t.Literal('urn:ietf:params:oauth:token-type:access_token', {
          example: 'urn:ietf:params:oauth:token-type:access_token',
          description:
            'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        }),
      ),
      actor_token: t.Optional(
        t.String({
          example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
          description:
            'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        }),
      ),
      actor_token_type: t.Optional(
        t.Literal('urn:ietf:params:oauth:token-type:id_token', {
          example: 'urn:ietf:params:oauth:token-type:id_token',
          description:
            'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        }),
      ),
      scope: t.Optional(
        t.String({
          example: 'item_upload item_preview base_explorer',
          description:
            'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**..',
        }),
      ),
      resource: t.Optional(
        t.String({
          format: 'url',
          example: 'https://api.box.com/2.0/files/123456',
          description: 'Full URL for the file that the token should be generated for.',
        }),
      ),
      box_subject_type: t.Optional(
        t.UnionEnum(['enterprise', 'user'], {
          example: 'enterprise',
          description: 'Used in combination with `client_credentials` as the `grant_type`.',
          default: undefined,
        }),
      ),
      box_subject_id: t.Optional(
        t.String({
          example: '123456789',
          description:
            'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
        }),
      ),
      box_shared_link: t.Optional(
        t.String({
          format: 'url',
          example: 'https://cloud.box.com/s/123456',
          description:
            'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
        }),
      ),
    },
    { title: 'Token request', description: 'A request for a new OAuth 2.0 token.' },
  ),
  postOauth2TokenRefreshBody: t.Object(
    {
      grant_type: t.Literal('refresh_token', {
        example: 'refresh_token',
        description: 'The type of request being made, in this case a refresh request.',
      }),
      client_id: t.String({
        example: 'ly1nj6n11vionaie65emwzk575hnnmrk',
        description: 'The client ID of the application requesting to refresh the token.',
      }),
      client_secret: t.String({
        example: 'hOzsTeFlT6ko0dme22uGbQal04SBPYc1',
        description: 'The client secret of the application requesting to refresh the token.',
      }),
      refresh_token: t.String({
        example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
        description: 'The refresh token to refresh.',
      }),
    },
    {
      title: 'Refresh access token',
      description:
        'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
    },
  ),
  post_oauth2_revokeBody: t.Object(
    {
      client_id: t.Optional(
        t.String({
          example: 'ly1nj6n11vionaie65emwzk575hnnmrk',
          description: 'The Client ID of the application requesting to revoke the\naccess token.',
        }),
      ),
      client_secret: t.Optional(
        t.String({
          example: 'hOzsTeFlT6ko0dme22uGbQal04SBPYc1',
          description:
            'The client secret of the application requesting to revoke\nan access token.',
        }),
      ),
      token: t.Optional(
        t.String({
          example: 'n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW',
          description: 'The access token to revoke.',
        }),
      ),
    },
    { title: 'Token revocation request', description: 'A request to revoke an OAuth 2.0 token.' },
  ),
} as const

export type Oauth2Model = { [k in keyof typeof Oauth2Model]: UnwrapSchema<(typeof Oauth2Model)[k]> }
