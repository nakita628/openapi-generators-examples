import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InstanceCommunicationSchema,
  InstanceProtectSchema,
  InstanceRestrictionsSchema,
  InstanceSchema,
  OAuthApplicationSettingsSchema,
  OrganizationSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const instanceRouter = t.router({
  getInstance: t.procedure.output(InstanceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchInstance: t.procedure
    .input(
      type({
        'test_mode?': type('boolean | null').describe(
          'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
        ),
        'hibp?': type('boolean | null').describe(
          'Whether the instance should be using the HIBP service to check passwords for breaches',
        ),
        'support_email?': 'string | null',
        'clerk_js_version?': 'string | null',
        'development_origin?': 'string | null',
        'allowed_origins?': type('string[] | null').describe(
          "For browser-like stacks such as browser extensions, Electron, or Capacitor.js (not officially supported), the instance allowed origins need to be updated with the request origin value. For Chrome extensions popup, background, or service worker pages, the origin is chrome-extension://extension_uuid. For Electron apps using `@clerk/electron`, the origins are the custom renderer scheme registered with `createClerkBridge()`, for example `my-app://renderer`, and, during development, the renderer's dev server origin, for example `http://localhost:5173`. For Capacitor, the origin is capacitor://localhost.\nSend an empty array to remove all allowed origins. A null value leaves the current list unchanged.",
        ),
        'allowed_subdomains?': type('string[] | null').describe(
          "Subdomains of the instance's own domains that may originate requests while `subdomain_allowlist_enabled` is true. Each entry is either an exact host (`app.example.com`) or a wildcard anchored on a host beneath one of the instance's domains (`*.preview.example.com`), which covers every host under that anchor but not the anchor itself.\nEntries are stored folded to lower case with any trailing dot removed, the form the origin check compares against, so entries differing only in those respects are one entry. Entries already stored are not validated again, so a list read back from the instance can always be written again unchanged. Send an empty array to remove all entries. A null value leaves the current list unchanged. Production instances only.",
        ),
        'subdomain_allowlist_enabled?': type('boolean | null').describe(
          "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only.",
        ),
        'cookieless_dev?': type('boolean | null').describe(
          'Whether the instance should operate in cookieless development mode (i.e. without third-party cookies).\nDeprecated: Please use `url_based_session_syncing` instead.',
        ),
        'url_based_session_syncing?': type('boolean | null').describe(
          'Whether the instance should use URL-based session syncing in development mode (i.e. without third-party cookies).',
        ),
        'preferred_sign_in_strategy_when_password_required?': type(
          "'password' | 'otp' | '' | null",
        ).describe(
          'When password is required at the instance level, sets the preferred sign-in strategy surfaced to Clerk components. Has no effect when password is not required. Defaults to `password`. Set to an empty string to clear the override.',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInstanceRestrictions: t.procedure
    .input(
      type({
        'allowlist?': 'boolean | null',
        'blocklist?': 'boolean | null',
        'allowlist_blocklist_disabled_on_sign_in?': 'boolean | null',
        'block_email_subaddresses?': 'boolean | null',
        'block_disposable_email_domains?': 'boolean | null',
        '+': 'reject',
      }),
    )
    .output(InstanceRestrictionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceProtect: t.procedure.output(InstanceProtectSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchInstanceProtect: t.procedure
    .input(
      type({
        'rules_enabled?': type('boolean | null').describe(
          'Set true to enforce Protect rules on this instance. Set false to stop enforcing and return the instance to its default posture, where traffic is still evaluated in shadow but nothing is blocked. This does not remove the instance from Protect.',
        ),
        '+': 'reject',
      }),
    )
    .output(InstanceProtectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceCommunication: t.procedure.output(InstanceCommunicationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchInstanceCommunication: t.procedure
    .input(
      type({
        'blocked_country_codes?': type(
          type(type(type('string').and(/^[A-Z]{2}$/)).array())
            .and(type('unknown[] <= 250'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
          .or('null')
          .describe(
            'ISO 3166-1 alpha-2 country codes to block for SMS delivery. Whole-list replacement. Codes must be uppercase, 2-letter, and unique within the array.',
          ),
        '+': 'reject',
      }),
    )
    .output(InstanceCommunicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceOauthApplicationSettings: t.procedure
    .output(OAuthApplicationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInstanceOauthApplicationSettings: t.procedure
    .input(
      type({
        'dynamic_oauth_client_registration?': type('boolean | null').describe(
          'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
        ),
        'dynamic_client_allowed_scopes?': type('string[] | null').describe(
          'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
        ),
        'default_scopes?': type('string[] | null').describe(
          'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Accepts built-in keys and current custom catalog keys. `advertised` does not affect eligibility. Duplicate keys, unknown keys, and `offline_access` are rejected. An empty array or null resets to Clerk-provided defaults.\n',
        ),
        'oauth_jwt_access_tokens?': type('boolean | null').describe(
          'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
        ),
        'aud_claim_enabled?': type('boolean | null').describe(
          'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
        ),
        'aud_claim_refresh_backfill_enabled?': type('boolean | null').describe(
          'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
        ),
        'pkce_required?': type('boolean | null').describe(
          'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
        ),
        'revoke_oauth_grants_on_session_end?': type('boolean | null').describe(
          "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
        ),
        'client_id_metadata_documents_advertised?': type('boolean | null').describe(
          'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
        ),
        'client_id_metadata_documents_only_allow_pre_registered_clients?': type(
          'boolean | null',
        ).describe(
          'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
        ),
        'client_id_metadata_documents_block_implicitly_allowed_clients?': type(
          'boolean | null',
        ).describe(
          'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
        ),
        '+': 'reject',
      }),
    )
    .output(OAuthApplicationSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceChangeDomain: t.procedure
    .input(
      type({
        'home_url?': type('string').describe(
          'The new home URL of the production instance e.g. https://www.example.com',
        ),
        'is_secondary?': type('boolean').describe(
          'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceOrganizationSettings: t.procedure.output(OrganizationSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchInstanceOrganizationSettings: t.procedure
    .input(
      type({
        'enabled?': 'boolean | null',
        'max_allowed_memberships?': 'number.integer | null',
        'admin_delete_enabled?': 'boolean | null',
        'domains_enabled?': 'boolean | null',
        'slug_disabled?': 'boolean | null',
        'domains_enrollment_modes?': type('string[]').describe(
          "Specify which enrollment modes to enable for your Organization Domains.\nSupported modes are 'automatic_invitation' & 'automatic_suggestion'.",
        ),
        'creator_role_id?': type('string | null').describe(
          'Specify what the default organization role is for an organization creator.',
        ),
        'domains_default_role_id?': type('string | null').describe(
          'Specify what the default organization role is for the organization domains.',
        ),
        '+': 'reject',
      }),
    )
    .output(OrganizationSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
