import { t, type UnwrapSchema } from 'elysia'

export const InstanceModel = {
  UpdateInstanceBody: t.Object(
    {
      test_mode: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
          }),
          t.Null(),
        ]),
      ),
      hibp: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether the instance should be using the HIBP service to check passwords for breaches',
          }),
          t.Null(),
        ]),
      ),
      support_email: t.Optional(t.Union([t.String(), t.Null()])),
      clerk_js_version: t.Optional(t.Union([t.String(), t.Null()])),
      development_origin: t.Optional(t.Union([t.String(), t.Null()])),
      allowed_origins: t.Optional(
        t.Union([
          t.Array(t.String(), {
            description:
              "For browser-like stacks such as browser extensions, Electron, or Capacitor.js (not officially supported), the instance allowed origins need to be updated with the request origin value. For Chrome extensions popup, background, or service worker pages, the origin is chrome-extension://extension_uuid. For Electron apps using `@clerk/electron`, the origins are the custom renderer scheme registered with `createClerkBridge()`, for example `my-app://renderer`, and, during development, the renderer's dev server origin, for example `http://localhost:5173`. For Capacitor, the origin is capacitor://localhost.\nSend an empty array to remove all allowed origins. A null value leaves the current list unchanged.",
          }),
          t.Null(),
        ]),
      ),
      allowed_subdomains: t.Optional(
        t.Union([
          t.Array(t.String(), {
            description:
              "Subdomains of the instance's own domains that may originate requests while `subdomain_allowlist_enabled` is true. Each entry is either an exact host (`app.example.com`) or a wildcard anchored on a host beneath one of the instance's domains (`*.preview.example.com`), which covers every host under that anchor but not the anchor itself.\nEntries are stored folded to lower case with any trailing dot removed, the form the origin check compares against, so entries differing only in those respects are one entry. Entries already stored are not validated again, so a list read back from the instance can always be written again unchanged. Send an empty array to remove all entries. A null value leaves the current list unchanged. Production instances only.",
          }),
          t.Null(),
        ]),
      ),
      subdomain_allowlist_enabled: t.Optional(
        t.Union([
          t.Boolean({
            description:
              "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only.",
          }),
          t.Null(),
        ]),
      ),
      cookieless_dev: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether the instance should operate in cookieless development mode (i.e. without third-party cookies).\nDeprecated: Please use `url_based_session_syncing` instead.',
            deprecated: true,
          }),
          t.Null(),
        ]),
      ),
      url_based_session_syncing: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether the instance should use URL-based session syncing in development mode (i.e. without third-party cookies).',
          }),
          t.Null(),
        ]),
      ),
      preferred_sign_in_strategy_when_password_required: t.Optional(
        t.Union([
          t.UnionEnum(['password', 'otp', ''], {
            description:
              'When password is required at the instance level, sets the preferred sign-in strategy surfaced to Clerk components. Has no effect when password is not required. Defaults to `password`. Set to an empty string to clear the override.',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  UpdateInstanceRestrictionsBody: t.Object(
    {
      allowlist: t.Optional(t.Union([t.Boolean(), t.Null()])),
      blocklist: t.Optional(t.Union([t.Boolean(), t.Null()])),
      allowlist_blocklist_disabled_on_sign_in: t.Optional(t.Union([t.Boolean(), t.Null()])),
      block_email_subaddresses: t.Optional(t.Union([t.Boolean(), t.Null()])),
      block_disposable_email_domains: t.Optional(t.Union([t.Boolean(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  UpdateInstanceProtectBody: t.Object(
    {
      rules_enabled: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Set true to enforce Protect rules on this instance. Set false to stop enforcing and return the instance to its default posture, where traffic is still evaluated in shadow but nothing is blocked. This does not remove the instance from Protect.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  UpdateInstanceCommunicationBody: t.Object(
    {
      blocked_country_codes: t.Optional(
        t.Union([
          t.Array(t.String({ pattern: '^[A-Z]{2}$' }), {
            maxItems: 250,
            uniqueItems: true,
            description:
              'ISO 3166-1 alpha-2 country codes to block for SMS delivery. Whole-list replacement. Codes must be uppercase, 2-letter, and unique within the array.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  UpdateInstanceOAuthApplicationSettingsBody: t.Object(
    {
      dynamic_oauth_client_registration: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
          }),
          t.Null(),
        ]),
      ),
      dynamic_client_allowed_scopes: t.Optional(
        t.Union([
          t.Array(t.String(), {
            description:
              'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
          }),
          t.Null(),
        ]),
      ),
      default_scopes: t.Optional(
        t.Union([
          t.Array(t.String(), {
            description:
              'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Accepts built-in keys and current custom catalog keys. `advertised` does not affect eligibility. Duplicate keys, unknown keys, and `offline_access` are rejected. An empty array or null resets to Clerk-provided defaults.\n',
          }),
          t.Null(),
        ]),
      ),
      oauth_jwt_access_tokens: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
          }),
          t.Null(),
        ]),
      ),
      aud_claim_enabled: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
          }),
          t.Null(),
        ]),
      ),
      aud_claim_refresh_backfill_enabled: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
          }),
          t.Null(),
        ]),
      ),
      pkce_required: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
          }),
          t.Null(),
        ]),
      ),
      revoke_oauth_grants_on_session_end: t.Optional(
        t.Union([
          t.Boolean({
            description:
              "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
          }),
          t.Null(),
        ]),
      ),
      client_id_metadata_documents_advertised: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
          }),
          t.Null(),
        ]),
      ),
      client_id_metadata_documents_only_allow_pre_registered_clients: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
          }),
          t.Null(),
        ]),
      ),
      client_id_metadata_documents_block_implicitly_allowed_clients: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  ChangeProductionInstanceDomainBody: t.Object(
    {
      home_url: t.Optional(
        t.String({
          description: 'The new home URL of the production instance e.g. https://www.example.com',
        }),
      ),
      is_secondary: t.Optional(
        t.Boolean({
          description:
            'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  UpdateInstanceOrganizationSettingsBody: t.Object(
    {
      enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
      max_allowed_memberships: t.Optional(
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
      ),
      admin_delete_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
      domains_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
      slug_disabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
      domains_enrollment_modes: t.Optional(
        t.Array(t.String(), {
          description:
            "Specify which enrollment modes to enable for your Organization Domains.\nSupported modes are 'automatic_invitation' & 'automatic_suggestion'.",
        }),
      ),
      creator_role_id: t.Optional(
        t.Union([
          t.String({
            description:
              'Specify what the default organization role is for an organization creator.',
          }),
          t.Null(),
        ]),
      ),
      domains_default_role_id: t.Optional(
        t.Union([
          t.String({
            description:
              'Specify what the default organization role is for the organization domains.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type InstanceModel = {
  [k in keyof typeof InstanceModel]: UnwrapSchema<(typeof InstanceModel)[k]>
}
