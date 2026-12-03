import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const oauthApplicationsHandler = new Hono()
  .get(
    '/oauth_applications',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          order_by: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('+created_at')),
          ),
          name_query: Schema.optionalKey(Schema.String),
          client_id_metadata_document: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
            }),
          ),
          client_id_metadata_document_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
              jsonSchemaExamples: ['https://mcp-client.example.com/oauth/client-metadata.json'],
            }),
          ),
          redirect_uris: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'An array of redirect URIs of the new OAuth application',
            }),
          ),
          callback_url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({
              description: 'The callback URL of the new OAuth application',
              jsonSchemaDeprecated: true,
            }),
          ),
          scopes: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('profile email')))
            .annotate({
              description:
                "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
              jsonSchemaExamples: ['profile email public_metadata'],
            }),
          consent_screen_enabled: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({
              description: 'True to enable a consent screen to display in the authentication flow.',
            }),
          pkce_required: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description: 'True to require the Proof Key of Code Exchange (PKCE) flow.',
            }),
          audience_uri: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
            }),
          ),
          token_exchange_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
            }),
          ),
          adopt_audience_resource: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
            }),
          ),
          device_authorization_grant_enabled: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
            }),
          public: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_applications/:oauth_application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth_applications/:oauth_application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/oauth_applications/:oauth_application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The new name of the OAuth application.\nMax length: 256',
              }),
            ),
            redirect_uris: Schema.optionalKey(
              Schema.NullOr(Schema.Array(Schema.String)).annotate({
                description: 'An array of redirect URIs of the new OAuth application',
              }),
            ),
            callback_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ),
              ).annotate({
                description: 'The new callback URL of the OAuth application',
                jsonSchemaDeprecated: true,
              }),
            ),
            scopes: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ),
              ).annotate({
                description:
                  "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
                jsonSchemaExamples: [
                  'profile email offline_access public_metadata private_metadata',
                ],
              }),
            ),
            consent_screen_enabled: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
              }),
            ),
            pkce_required: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'True to require the Proof Key of Code Exchange (PKCE) flow.',
              }),
            ),
            audience_uri: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
              }),
            ),
            token_exchange_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
              }),
            ),
            adopt_audience_resource: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
              }),
            ),
            device_authorization_grant_enabled: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
              }),
            ),
            public: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'redirect_uris',
                'callback_url',
                'scopes',
                'consent_screen_enabled',
                'pkce_required',
                'audience_uri',
                'token_exchange_enabled',
                'adopt_audience_resource',
                'device_authorization_grant_enabled',
                'public',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/oauth_applications/:oauth_application_id/logo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uploader_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the user that will be credited with the image upload.',
            }),
          ),
          file: Schema.instanceOf(File),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/rotate_secret',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/revoke_token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ oauth_application_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            token: Schema.String.annotate({
              description:
                'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/access_tokens/verify',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The access token to verify.',
              jsonSchemaExamples: ['XXXXXXXXXXXXXX'],
            }),
          ),
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The access token to verify. This is deprecated, use `access_token` instead.',
              jsonSchemaExamples: ['XXXXXXXXXXXXXX'],
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
