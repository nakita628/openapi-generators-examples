import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthApplicationsHandler = new Hono()
  .get(
    '/oauth_applications',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z.string().default('+created_at').exactOptional(),
        name_query: z.string().exactOptional(),
        client_id_metadata_document: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
          })
          .exactOptional(),
        client_id_metadata_document_url: z
          .string()
          .meta({
            description:
              "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
            examples: ['https://mcp-client.example.com/oauth/client-metadata.json'],
          })
          .exactOptional(),
        redirect_uris: z
          .array(z.string())
          .nullable()
          .meta({ description: 'An array of redirect URIs of the new OAuth application' })
          .exactOptional(),
        callback_url: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'The callback URL of the new OAuth application', deprecated: true })
          .exactOptional(),
        scopes: z
          .string()
          .max(1024)
          .nullable()
          .default('profile email')
          .meta({
            description:
              "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
            examples: ['profile email public_metadata'],
          })
          .exactOptional(),
        consent_screen_enabled: z
          .boolean()
          .nullable()
          .default(true)
          .meta({
            description: 'True to enable a consent screen to display in the authentication flow.',
          })
          .exactOptional(),
        pkce_required: z
          .boolean()
          .nullable()
          .default(false)
          .meta({ description: 'True to require the Proof Key of Code Exchange (PKCE) flow.' })
          .exactOptional(),
        audience_uri: z
          .string()
          .nullable()
          .meta({
            description:
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
          })
          .exactOptional(),
        token_exchange_enabled: z
          .boolean()
          .meta({
            description:
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
          })
          .exactOptional(),
        adopt_audience_resource: z
          .boolean()
          .meta({
            description:
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
          })
          .exactOptional(),
        device_authorization_grant_enabled: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
          })
          .exactOptional(),
        public: z
          .boolean()
          .nullable()
          .meta({
            description:
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_applications/:oauth_application_id',
    sValidator('param', z.object({ oauth_application_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth_applications/:oauth_application_id',
    sValidator('param', z.object({ oauth_application_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/oauth_applications/:oauth_application_id',
    sValidator('param', z.object({ oauth_application_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The new name of the OAuth application.\nMax length: 256' })
          .exactOptional(),
        redirect_uris: z
          .array(z.string())
          .nullable()
          .meta({ description: 'An array of redirect URIs of the new OAuth application' })
          .exactOptional(),
        callback_url: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'The new callback URL of the OAuth application', deprecated: true })
          .exactOptional(),
        scopes: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
            examples: ['profile email offline_access public_metadata private_metadata'],
          })
          .exactOptional(),
        consent_screen_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
          })
          .exactOptional(),
        pkce_required: z
          .boolean()
          .nullable()
          .meta({ description: 'True to require the Proof Key of Code Exchange (PKCE) flow.' })
          .exactOptional(),
        audience_uri: z
          .string()
          .nullable()
          .meta({
            description:
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
          })
          .exactOptional(),
        token_exchange_enabled: z
          .boolean()
          .meta({
            description:
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
          })
          .exactOptional(),
        adopt_audience_resource: z
          .boolean()
          .meta({
            description:
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
          })
          .exactOptional(),
        device_authorization_grant_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
          })
          .exactOptional(),
        public: z
          .boolean()
          .nullable()
          .meta({
            description:
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/oauth_applications/:oauth_application_id/logo',
    sValidator('param', z.object({ oauth_application_id: z.string() })),
    sValidator(
      'form',
      z.object({
        uploader_user_id: z
          .string()
          .meta({ description: 'The ID of the user that will be credited with the image upload.' })
          .exactOptional(),
        file: z.file(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/rotate_secret',
    sValidator('param', z.object({ oauth_application_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/revoke_token',
    sValidator('param', z.object({ oauth_application_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        token: z
          .string()
          .meta({
            description:
              'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/access_tokens/verify',
    sValidator(
      'json',
      z.object({
        access_token: z
          .string()
          .meta({ description: 'The access token to verify.', examples: ['XXXXXXXXXXXXXX'] })
          .exactOptional(),
        secret: z
          .string()
          .meta({
            description:
              'The access token to verify. This is deprecated, use `access_token` instead.',
            examples: ['XXXXXXXXXXXXXX'],
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
