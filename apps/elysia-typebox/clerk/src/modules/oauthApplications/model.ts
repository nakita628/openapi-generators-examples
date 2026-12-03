import { t, type UnwrapSchema } from 'elysia'

export const OauthApplicationsModel = {
  ListOAuthApplicationsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    order_by: t.Optional(t.String({ default: '+created_at' })),
    name_query: t.Optional(t.String()),
    client_id_metadata_document: t.Optional(t.Boolean({ default: false })),
  }),
  CreateOAuthApplicationBody: t.Object({
    name: t.Optional(
      t.String({
        description:
          "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
      }),
    ),
    client_id_metadata_document_url: t.Optional(
      t.String({
        example: 'https://mcp-client.example.com/oauth/client-metadata.json',
        description:
          "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
      }),
    ),
    redirect_uris: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'An array of redirect URIs of the new OAuth application',
        }),
        t.Null(),
      ]),
    ),
    callback_url: t.Optional(
      t.Union([
        t.String({
          maxLength: 1024,
          description: 'The callback URL of the new OAuth application',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    scopes: t.Optional(
      t.Union([
        t.String({
          maxLength: 1024,
          example: 'profile email public_metadata',
          description:
            "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
          default: 'profile email',
        }),
        t.Null(),
      ]),
    ),
    consent_screen_enabled: t.Optional(
      t.Union([
        t.Boolean({
          description: 'True to enable a consent screen to display in the authentication flow.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    pkce_required: t.Optional(
      t.Union([
        t.Boolean({
          description: 'True to require the Proof Key of Code Exchange (PKCE) flow.',
          default: false,
        }),
        t.Null(),
      ]),
    ),
    audience_uri: t.Optional(
      t.Union([
        t.String({
          description:
            'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
        }),
        t.Null(),
      ]),
    ),
    token_exchange_enabled: t.Optional(
      t.Boolean({
        description:
          'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
      }),
    ),
    adopt_audience_resource: t.Optional(
      t.Boolean({
        description:
          "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
      }),
    ),
    device_authorization_grant_enabled: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
          default: false,
        }),
        t.Null(),
      ]),
    ),
    public: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
        }),
        t.Null(),
      ]),
    ),
  }),
  GetOAuthApplicationParams: t.Object({ oauth_application_id: t.String() }),
  DeleteOAuthApplicationParams: t.Object({ oauth_application_id: t.String() }),
  UpdateOAuthApplicationParams: t.Object({ oauth_application_id: t.String() }),
  UpdateOAuthApplicationBody: t.Object(
    {
      name: t.Optional(
        t.Union([
          t.String({ description: 'The new name of the OAuth application.\nMax length: 256' }),
          t.Null(),
        ]),
      ),
      redirect_uris: t.Optional(
        t.Union([
          t.Array(t.String(), {
            description: 'An array of redirect URIs of the new OAuth application',
          }),
          t.Null(),
        ]),
      ),
      callback_url: t.Optional(
        t.Union([
          t.String({
            maxLength: 1024,
            description: 'The new callback URL of the OAuth application',
            deprecated: true,
          }),
          t.Null(),
        ]),
      ),
      scopes: t.Optional(
        t.Union([
          t.String({
            maxLength: 1024,
            example: 'profile email offline_access public_metadata private_metadata',
            description:
              "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
          }),
          t.Null(),
        ]),
      ),
      consent_screen_enabled: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
          }),
          t.Null(),
        ]),
      ),
      pkce_required: t.Optional(
        t.Union([
          t.Boolean({ description: 'True to require the Proof Key of Code Exchange (PKCE) flow.' }),
          t.Null(),
        ]),
      ),
      audience_uri: t.Optional(
        t.Union([
          t.String({
            description:
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
          }),
          t.Null(),
        ]),
      ),
      token_exchange_enabled: t.Optional(
        t.Boolean({
          description:
            'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
        }),
      ),
      adopt_audience_resource: t.Optional(
        t.Boolean({
          description:
            "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
        }),
      ),
      device_authorization_grant_enabled: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
          }),
          t.Null(),
        ]),
      ),
      public: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  UploadOAuthApplicationLogoParams: t.Object({ oauth_application_id: t.String() }),
  UploadOAuthApplicationLogoBody: t.Form({
    uploader_user_id: t.Optional(
      t.String({ description: 'The ID of the user that will be credited with the image upload.' }),
    ),
    file: t.File(),
  }),
  RotateOAuthApplicationSecretParams: t.Object({ oauth_application_id: t.String() }),
  RevokeOAuthApplicationTokenParams: t.Object({ oauth_application_id: t.String() }),
  RevokeOAuthApplicationTokenBody: t.Object(
    {
      token: t.String({
        description:
          'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
      }),
    },
    { additionalProperties: false },
  ),
  verifyOAuthAccessTokenBody: t.Object({
    access_token: t.Optional(
      t.String({ example: 'XXXXXXXXXXXXXX', description: 'The access token to verify.' }),
    ),
    secret: t.Optional(
      t.String({
        example: 'XXXXXXXXXXXXXX',
        description: 'The access token to verify. This is deprecated, use `access_token` instead.',
        deprecated: true,
      }),
    ),
  }),
  verifyOAuthAccessTokenResponse200: t.Union([
    t.Object(
      {
        object: t.Literal('clerk_idp_oauth_access_token', {
          example: 'clerk_idp_oauth_access_token',
        }),
        id: t.String({
          pattern: '^oat_[0-9A-Fa-f]{32}$',
          example: 'oat_0ef5a7a33d87ed87ee7954c845d80450',
        }),
        client_id: t.String({ example: 'client_2xhFjEI5X2qWRvtV13BzSj8H6Dk' }),
        subject: t.String({
          pattern: '^user_\\w{27}$',
          example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
        }),
        scopes: t.Array(t.String(), { example: ['read', 'write'] }),
        aud: t.Optional(
          t.Array(t.String(), {
            example: ['https://api.example.com'],
            description: 'The audiences of the access token. Omitted when no audience is set.',
          }),
        ),
        act: t.Optional(
          t.Object(
            {
              iss: t.Optional(t.String()),
              sub: t.String(),
              act: t.Optional(t.Object({ iss: t.Optional(t.String()), sub: t.String() })),
            },
            {
              example: {
                iss: 'https://clerk.example.com',
                sub: 'client_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
                act: {
                  iss: 'https://clerk.example.com',
                  sub: 'client_3yiGkFJ6Y3rXSwuW24CaTk9I7El',
                },
              },
              description:
                'The actor chain of an access token issued by an OAuth 2.0 Token Exchange (RFC 8693 section 4.1). Omitted for other access tokens.',
            },
          ),
        ),
        org_id: t.Optional(
          t.String({
            description: 'The default organization of the grant. Omitted when the grant has none.',
          }),
        ),
        granted_orgs: t.Optional(
          t.Array(t.Object({ id: t.String({ minLength: 1 }), name: t.String() }), {
            description:
              'The organizations the user granted in one consent, default first. Present only when two or more were granted.',
          }),
        ),
        revoked: t.Boolean({ example: false }),
        revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
        expired: t.Boolean({ example: false }),
        expiration: t.Union([t.Number({ example: 1716883200 }), t.Null()]),
        created_at: t.Number({ example: 1716883200 }),
        updated_at: t.Number({ example: 1716883200 }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        active: t.Literal(false, {
          example: false,
          description: 'Indicates that a JWT access token is not active (expired)',
        }),
      },
      { additionalProperties: false },
    ),
  ]),
  verifyOAuthAccessTokenResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  verifyOAuthAccessTokenResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
} as const

export type OauthApplicationsModel = {
  [k in keyof typeof OauthApplicationsModel]: UnwrapSchema<(typeof OauthApplicationsModel)[k]>
}
