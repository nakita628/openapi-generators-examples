import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthApplicationsHandler = new Hono()
  .get(
    '/oauth_applications',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': 'string',
        'name_query?': 'string',
        'client_id_metadata_document?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications',
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
        ),
        'client_id_metadata_document_url?': type('string').describe(
          "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
        ),
        'redirect_uris?': type('string[] | null').describe(
          'An array of redirect URIs of the new OAuth application',
        ),
        'callback_url?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe('The callback URL of the new OAuth application'),
        'scopes?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe(
            "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
          ),
        'consent_screen_enabled?': type('boolean | null').describe(
          'True to enable a consent screen to display in the authentication flow.',
        ),
        'pkce_required?': type('boolean | null').describe(
          'True to require the Proof Key of Code Exchange (PKCE) flow.',
        ),
        'audience_uri?': type('string | null').describe(
          'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
        ),
        'token_exchange_enabled?': type('boolean').describe(
          'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
        ),
        'adopt_audience_resource?': type('boolean').describe(
          "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
        ),
        'device_authorization_grant_enabled?': type('boolean | null').describe(
          'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
        ),
        'public?': type('boolean | null').describe(
          'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_applications/:oauth_application_id',
    sValidator('param', type({ oauth_application_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth_applications/:oauth_application_id',
    sValidator('param', type({ oauth_application_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/oauth_applications/:oauth_application_id',
    sValidator('param', type({ oauth_application_id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string | null').describe(
          'The new name of the OAuth application.\nMax length: 256',
        ),
        'redirect_uris?': type('string[] | null').describe(
          'An array of redirect URIs of the new OAuth application',
        ),
        'callback_url?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe('The new callback URL of the OAuth application'),
        'scopes?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe(
            "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
          ),
        'consent_screen_enabled?': type('boolean | null').describe(
          'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
        ),
        'pkce_required?': type('boolean | null').describe(
          'True to require the Proof Key of Code Exchange (PKCE) flow.',
        ),
        'audience_uri?': type('string | null').describe(
          'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
        ),
        'token_exchange_enabled?': type('boolean').describe(
          'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
        ),
        'adopt_audience_resource?': type('boolean').describe(
          "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
        ),
        'device_authorization_grant_enabled?': type('boolean | null').describe(
          'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
        ),
        'public?': type('boolean | null').describe(
          'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/oauth_applications/:oauth_application_id/logo',
    sValidator('param', type({ oauth_application_id: 'string' })),
    sValidator(
      'form',
      type({
        'uploader_user_id?': type('string').describe(
          'The ID of the user that will be credited with the image upload.',
        ),
        file: 'File',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/rotate_secret',
    sValidator('param', type({ oauth_application_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/revoke_token',
    sValidator('param', type({ oauth_application_id: 'string' })),
    sValidator(
      'json',
      type({
        token: type('string').describe(
          'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/access_tokens/verify',
    sValidator(
      'json',
      type({
        'access_token?': type('string').describe('The access token to verify.'),
        'secret?': type('string').describe(
          'The access token to verify. This is deprecated, use `access_token` instead.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
