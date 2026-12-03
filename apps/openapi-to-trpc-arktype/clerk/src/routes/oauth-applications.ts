import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeletedObjectSchema,
  OAuthApplicationSchema,
  OAuthApplicationWithSecretSchema,
  OAuthApplicationsSchema,
} from '../components'

const t = initTRPC.create()

export const oauthApplicationsRouter = t.router({
  getOauthApplications: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
        'order_by?': 'string',
        'name_query?': 'string',
        'client_id_metadata_document?': 'boolean',
      }),
    )
    .output(OAuthApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplications: t.procedure
    .input(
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
    )
    .output(OAuthApplicationWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthApplicationsOauthApplicationId: t.procedure
    .input(type({ oauth_application_id: 'string' }))
    .output(OAuthApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauthApplicationsOauthApplicationId: t.procedure
    .input(type({ oauth_application_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOauthApplicationsOauthApplicationId: t.procedure
    .input(
      type({
        oauth_application_id: 'string',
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
      }),
    )
    .output(OAuthApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOauthApplicationsOauthApplicationIdLogo: t.procedure
    .input(type({ oauth_application_id: 'string' }))
    .output(OAuthApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsOauthApplicationIdRotateSecret: t.procedure
    .input(type({ oauth_application_id: 'string' }))
    .output(OAuthApplicationWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsOauthApplicationIdRevokeToken: t.procedure
    .input(
      type({
        oauth_application_id: 'string',
        token: type('string').describe(
          'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsAccessTokensVerify: t.procedure
    .input(
      type({
        'access_token?': type('string').describe('The access token to verify.'),
        'secret?': type('string').describe(
          'The access token to verify. This is deprecated, use `access_token` instead.',
        ),
      }),
    )
    .output(
      type(
        type({
          object: "'clerk_idp_oauth_access_token'",
          id: type('string').and(/^oat_[0-9A-Fa-f]{32}$/),
          client_id: 'string',
          subject: type('string').and(/^user_\w{27}$/),
          scopes: 'string[]',
          'aud?': type('string[]').describe(
            'The audiences of the access token. Omitted when no audience is set.',
          ),
          'act?': type({
            'iss?': 'string',
            sub: 'string',
            'act?': type({ 'iss?': 'string', sub: 'string' }),
          }).describe(
            'The actor chain of an access token issued by an OAuth 2.0 Token Exchange (RFC 8693 section 4.1). Omitted for other access tokens.',
          ),
          'org_id?': type('string').describe(
            'The default organization of the grant. Omitted when the grant has none.',
          ),
          'granted_orgs?': type(
            type({
              id: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              name: 'string',
            }),
          )
            .array()
            .describe(
              'The organizations the user granted in one consent, default first. Present only when two or more were granted.',
            ),
          revoked: 'boolean',
          revocation_reason: 'string | null',
          expired: 'boolean',
          expiration: 'number | null',
          created_at: 'number',
          updated_at: 'number',
          '+': 'reject',
        }),
      ).or(
        type({
          active: type('false').describe(
            'Indicates that a JWT access token is not active (expired)',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
