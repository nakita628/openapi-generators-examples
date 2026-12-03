import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthApplicationsHandler = new Hono()
  .get(
    '/oauth_applications',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        order_by: v.optional(v.string(), '+created_at'),
        name_query: v.optional(v.string()),
        client_id_metadata_document: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications',
    sValidator(
      'json',
      v.object({
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
            ),
          ),
        ),
        client_id_metadata_document_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
            ),
            v.metadata({ examples: ['https://mcp-client.example.com/oauth/client-metadata.json'] }),
          ),
        ),
        redirect_uris: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('An array of redirect URIs of the new OAuth application'),
          ),
        ),
        callback_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description('The callback URL of the new OAuth application'),
            v.metadata({ deprecated: true }),
          ),
        ),
        scopes: v.pipe(
          v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))), 'profile email'),
          v.description(
            "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
          ),
          v.metadata({ examples: ['profile email public_metadata'] }),
        ),
        consent_screen_enabled: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description('True to enable a consent screen to display in the authentication flow.'),
        ),
        pkce_required: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description('True to require the Proof Key of Code Exchange (PKCE) flow.'),
        ),
        audience_uri: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
            ),
          ),
        ),
        token_exchange_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
            ),
          ),
        ),
        adopt_audience_resource: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
            ),
          ),
        ),
        device_authorization_grant_enabled: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
          ),
        ),
        public: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_applications/:oauth_application_id',
    sValidator('param', v.object({ oauth_application_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth_applications/:oauth_application_id',
    sValidator('param', v.object({ oauth_application_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/oauth_applications/:oauth_application_id',
    sValidator('param', v.object({ oauth_application_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          name: v.pipe(
            v.nullable(v.string()),
            v.description('The new name of the OAuth application.\nMax length: 256'),
          ),
          redirect_uris: v.pipe(
            v.nullable(v.array(v.string())),
            v.description('An array of redirect URIs of the new OAuth application'),
          ),
          callback_url: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description('The new callback URL of the OAuth application'),
            v.metadata({ deprecated: true }),
          ),
          scopes: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description(
              "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
            ),
            v.metadata({
              examples: ['profile email offline_access public_metadata private_metadata'],
            }),
          ),
          consent_screen_enabled: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
            ),
          ),
          pkce_required: v.pipe(
            v.nullable(v.boolean()),
            v.description('True to require the Proof Key of Code Exchange (PKCE) flow.'),
          ),
          audience_uri: v.pipe(
            v.nullable(v.string()),
            v.description(
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
            ),
          ),
          token_exchange_enabled: v.pipe(
            v.boolean(),
            v.description(
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
            ),
          ),
          adopt_audience_resource: v.pipe(
            v.boolean(),
            v.description(
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
            ),
          ),
          device_authorization_grant_enabled: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
            ),
          ),
          public: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/oauth_applications/:oauth_application_id/logo',
    sValidator('param', v.object({ oauth_application_id: v.string() })),
    sValidator(
      'form',
      v.object({
        uploader_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the user that will be credited with the image upload.'),
          ),
        ),
        file: v.file(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/rotate_secret',
    sValidator('param', v.object({ oauth_application_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/revoke_token',
    sValidator('param', v.object({ oauth_application_id: v.string() })),
    sValidator(
      'json',
      v.strictObject({
        token: v.pipe(
          v.string(),
          v.description(
            'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/access_tokens/verify',
    sValidator(
      'json',
      v.partial(
        v.object({
          access_token: v.pipe(
            v.string(),
            v.description('The access token to verify.'),
            v.metadata({ examples: ['XXXXXXXXXXXXXX'] }),
          ),
          secret: v.pipe(
            v.string(),
            v.description(
              'The access token to verify. This is deprecated, use `access_token` instead.',
            ),
            v.metadata({ examples: ['XXXXXXXXXXXXXX'], deprecated: true }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
