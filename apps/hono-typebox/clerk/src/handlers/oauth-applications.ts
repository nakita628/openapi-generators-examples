import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const oauthApplicationsHandler = new Hono()
  .get(
    '/oauth_applications',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.String({ default: '+created_at' })),
        name_query: Type.Optional(Type.String()),
        client_id_metadata_document: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
          }),
        ),
        client_id_metadata_document_url: Type.Optional(
          Type.String({
            description:
              "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
            examples: ['https://mcp-client.example.com/oauth/client-metadata.json'],
          }),
        ),
        redirect_uris: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: 'An array of redirect URIs of the new OAuth application',
            }),
            Type.Null(),
          ]),
        ),
        callback_url: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 1024,
              description: 'The callback URL of the new OAuth application',
              deprecated: true,
            }),
            Type.Null(),
          ]),
        ),
        scopes: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 1024,
              description:
                "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
              examples: ['profile email public_metadata'],
              default: 'profile email',
            }),
            Type.Null(),
          ]),
        ),
        consent_screen_enabled: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'True to enable a consent screen to display in the authentication flow.',
              default: true,
            }),
            Type.Null(),
          ]),
        ),
        pkce_required: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'True to require the Proof Key of Code Exchange (PKCE) flow.',
              default: false,
            }),
            Type.Null(),
          ]),
        ),
        audience_uri: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
            }),
            Type.Null(),
          ]),
        ),
        token_exchange_enabled: Type.Optional(
          Type.Boolean({
            description:
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
          }),
        ),
        adopt_audience_resource: Type.Optional(
          Type.Boolean({
            description:
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
          }),
        ),
        device_authorization_grant_enabled: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
              default: false,
            }),
            Type.Null(),
          ]),
        ),
        public: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_applications/:oauth_application_id',
    tbValidator('param', Type.Object({ oauth_application_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth_applications/:oauth_application_id',
    tbValidator('param', Type.Object({ oauth_application_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/oauth_applications/:oauth_application_id',
    tbValidator('param', Type.Object({ oauth_application_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The new name of the OAuth application.\nMax length: 256',
              }),
              Type.Null(),
            ]),
          ),
          redirect_uris: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description: 'An array of redirect URIs of the new OAuth application',
              }),
              Type.Null(),
            ]),
          ),
          callback_url: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 1024,
                description: 'The new callback URL of the OAuth application',
                deprecated: true,
              }),
              Type.Null(),
            ]),
          ),
          scopes: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 1024,
                description:
                  "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
                examples: ['profile email offline_access public_metadata private_metadata'],
              }),
              Type.Null(),
            ]),
          ),
          consent_screen_enabled: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
              }),
              Type.Null(),
            ]),
          ),
          pkce_required: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'True to require the Proof Key of Code Exchange (PKCE) flow.',
              }),
              Type.Null(),
            ]),
          ),
          audience_uri: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
              }),
              Type.Null(),
            ]),
          ),
          token_exchange_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
            }),
          ),
          adopt_audience_resource: Type.Optional(
            Type.Boolean({
              description:
                "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
            }),
          ),
          device_authorization_grant_enabled: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
              }),
              Type.Null(),
            ]),
          ),
          public: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/oauth_applications/:oauth_application_id/logo',
    tbValidator('param', Type.Object({ oauth_application_id: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        uploader_user_id: Type.Optional(
          Type.String({
            description: 'The ID of the user that will be credited with the image upload.',
          }),
        ),
        file: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/rotate_secret',
    tbValidator('param', Type.Object({ oauth_application_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/revoke_token',
    tbValidator('param', Type.Object({ oauth_application_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          token: Type.String({
            description:
              'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/access_tokens/verify',
    tbValidator(
      'json',
      Type.Object({
        access_token: Type.Optional(
          Type.String({ description: 'The access token to verify.', examples: ['XXXXXXXXXXXXXX'] }),
        ),
        secret: Type.Optional(
          Type.String({
            description:
              'The access token to verify. This is deprecated, use `access_token` instead.',
            examples: ['XXXXXXXXXXXXXX'],
            deprecated: true,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
