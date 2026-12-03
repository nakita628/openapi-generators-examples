import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  PaymentRequiredResponse,
  InstanceResponse,
  InstanceRestrictionsResponse,
  InstanceProtectResponse,
  InstanceCommunicationResponse,
  InstanceOAuthApplicationSettingsResponse,
  OrganizationSettingsResponse,
} from '../components'

export const instanceHandler = new Hono()
  .get(
    '/instance',
    describeRoute({
      operationId: 'GetInstance',
      summary: 'Fetch the current instance',
      description: 'Fetches the current instance',
      tags: ['Instance Settings'],
      responses: { '200': InstanceResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/instance',
    describeRoute({
      operationId: 'UpdateInstance',
      summary: 'Update instance settings',
      description: 'Updates the settings of an instance',
      tags: ['Instance Settings'],
      responses: { '204': { description: 'Accepted' }, '422': UnprocessableEntityResponse },
    }),
    validator(
      'json',
      z.strictObject({
        test_mode: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
          })
          .exactOptional(),
        hibp: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether the instance should be using the HIBP service to check passwords for breaches',
          })
          .exactOptional(),
        support_email: z.string().nullable().exactOptional(),
        clerk_js_version: z.string().nullable().exactOptional(),
        development_origin: z.string().nullable().exactOptional(),
        allowed_origins: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              "For browser-like stacks such as browser extensions, Electron, or Capacitor.js (not officially supported), the instance allowed origins need to be updated with the request origin value. For Chrome extensions popup, background, or service worker pages, the origin is chrome-extension://extension_uuid. For Electron apps using `@clerk/electron`, the origins are the custom renderer scheme registered with `createClerkBridge()`, for example `my-app://renderer`, and, during development, the renderer's dev server origin, for example `http://localhost:5173`. For Capacitor, the origin is capacitor://localhost.\nSend an empty array to remove all allowed origins. A null value leaves the current list unchanged.",
          })
          .exactOptional(),
        allowed_subdomains: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              "Subdomains of the instance's own domains that may originate requests while `subdomain_allowlist_enabled` is true. Each entry is either an exact host (`app.example.com`) or a wildcard anchored on a host beneath one of the instance's domains (`*.preview.example.com`), which covers every host under that anchor but not the anchor itself.\nEntries are stored folded to lower case with any trailing dot removed, the form the origin check compares against, so entries differing only in those respects are one entry. Entries already stored are not validated again, so a list read back from the instance can always be written again unchanged. Send an empty array to remove all entries. A null value leaves the current list unchanged. Production instances only.",
          })
          .exactOptional(),
        subdomain_allowlist_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only.",
          })
          .exactOptional(),
        cookieless_dev: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether the instance should operate in cookieless development mode (i.e. without third-party cookies).\nDeprecated: Please use `url_based_session_syncing` instead.',
            deprecated: true,
          })
          .exactOptional(),
        url_based_session_syncing: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether the instance should use URL-based session syncing in development mode (i.e. without third-party cookies).',
          })
          .exactOptional(),
        preferred_sign_in_strategy_when_password_required: z
          .enum(['password', 'otp', ''])
          .nullable()
          .meta({
            description:
              'When password is required at the instance level, sets the preferred sign-in strategy surfaced to Clerk components. Has no effect when password is not required. Defaults to `password`. Set to an empty string to clear the override.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/instance/restrictions',
    describeRoute({
      operationId: 'UpdateInstanceRestrictions',
      summary: 'Update instance restrictions',
      description: 'Updates the restriction settings of an instance',
      tags: ['Instance Settings'],
      responses: {
        '200': InstanceRestrictionsResponse,
        '402': PaymentRequiredResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      z.strictObject({
        allowlist: z.boolean().nullable().exactOptional(),
        blocklist: z.boolean().nullable().exactOptional(),
        allowlist_blocklist_disabled_on_sign_in: z.boolean().nullable().exactOptional(),
        block_email_subaddresses: z.boolean().nullable().exactOptional(),
        block_disposable_email_domains: z.boolean().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/protect',
    describeRoute({
      operationId: 'GetInstanceProtect',
      summary: 'Get instance protect settings',
      tags: ['Instance Settings'],
      responses: { '200': InstanceProtectResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/instance/protect',
    describeRoute({
      operationId: 'UpdateInstanceProtect',
      summary: 'Update instance protect settings',
      tags: ['Instance Settings'],
      responses: { '200': InstanceProtectResponse, '422': UnprocessableEntityResponse },
    }),
    validator(
      'json',
      z.strictObject({
        rules_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Set true to enforce Protect rules on this instance. Set false to stop enforcing and return the instance to its default posture, where traffic is still evaluated in shadow but nothing is blocked. This does not remove the instance from Protect.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/communication',
    describeRoute({
      operationId: 'GetInstanceCommunication',
      summary: 'Get instance communication settings',
      description:
        'Retrieves the per-instance SMS communication settings, including the SMS country blocklist.',
      tags: ['Instance Settings'],
      responses: { '200': InstanceCommunicationResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/instance/communication',
    describeRoute({
      operationId: 'UpdateInstanceCommunication',
      summary: 'Update instance communication settings',
      description:
        "Replaces the SMS country blocklist for this instance. Pass the full set of ISO 3166-1\nalpha-2 country codes that should be blocked; codes that aren't recognized as SMS-tier\ncountries are silently dropped from the persisted list. Omitting `blocked_country_codes`\nis a no-op.\n",
      tags: ['Instance Settings'],
      responses: { '200': InstanceCommunicationResponse, '422': UnprocessableEntityResponse },
    }),
    validator(
      'json',
      z.strictObject({
        blocked_country_codes: z
          .array(z.string().regex(/^[A-Z]{2}$/))
          .max(250)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({
            description:
              'ISO 3166-1 alpha-2 country codes to block for SMS delivery. Whole-list replacement. Codes must be uppercase, 2-letter, and unique within the array.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/oauth_application_settings',
    describeRoute({
      operationId: 'GetInstanceOAuthApplicationSettings',
      summary: 'Get OAuth application settings',
      description:
        'Retrieves the settings for OAuth applications for the instance (dynamic client registration, JWT access tokens, etc.).',
      tags: ['Instance Settings'],
      responses: { '200': InstanceOAuthApplicationSettingsResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/instance/oauth_application_settings',
    describeRoute({
      operationId: 'UpdateInstanceOAuthApplicationSettings',
      summary: 'Update OAuth application settings',
      description: 'Updates the OAuth application settings for the instance.',
      tags: ['Instance Settings'],
      responses: {
        '200': InstanceOAuthApplicationSettingsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      z.strictObject({
        dynamic_oauth_client_registration: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
          })
          .exactOptional(),
        dynamic_client_allowed_scopes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
          })
          .exactOptional(),
        default_scopes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Accepts built-in keys and current custom catalog keys. `advertised` does not affect eligibility. Duplicate keys, unknown keys, and `offline_access` are rejected. An empty array or null resets to Clerk-provided defaults.\n',
          })
          .exactOptional(),
        oauth_jwt_access_tokens: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
          })
          .exactOptional(),
        aud_claim_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
          })
          .exactOptional(),
        aud_claim_refresh_backfill_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
          })
          .exactOptional(),
        pkce_required: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
          })
          .exactOptional(),
        revoke_oauth_grants_on_session_end: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
          })
          .exactOptional(),
        client_id_metadata_documents_advertised: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
          })
          .exactOptional(),
        client_id_metadata_documents_only_allow_pre_registered_clients: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
          })
          .exactOptional(),
        client_id_metadata_documents_block_implicitly_allowed_clients: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/change_domain',
    describeRoute({
      operationId: 'ChangeProductionInstanceDomain',
      summary: 'Update production instance domain',
      description:
        "Change the domain of a production instance.\n\nChanging the domain requires updating the [DNS records](https://clerk.com/docs/deployments/overview#dns-records) accordingly, deploying new [SSL certificates](https://clerk.com/docs/deployments/overview#deploy-certificates), updating your Social Connection's redirect URLs and setting the new keys in your code.\n\nWARNING: Changing your domain will invalidate all current user sessions (i.e. users will be logged out). Also, while your application is being deployed, a small downtime is expected to occur.\n\nReturns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      tags: ['Beta Features'],
      responses: {
        '202': { description: 'Accepted' },
        '400': ClerkErrorsResponse,
        '403': ClerkErrorsResponse,
        '422': ClerkErrorsResponse,
      },
    }),
    validator(
      'json',
      z.strictObject({
        home_url: z
          .string()
          .meta({
            description: 'The new home URL of the production instance e.g. https://www.example.com',
          })
          .exactOptional(),
        is_secondary: z
          .boolean()
          .meta({
            description:
              'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/organization_settings',
    describeRoute({
      operationId: 'GetInstanceOrganizationSettings',
      summary: 'Get instance organization settings',
      description: 'Retrieves the organization settings of the instance',
      tags: ['Instance Settings'],
      responses: {
        '200': OrganizationSettingsResponse,
        '402': PaymentRequiredResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/instance/organization_settings',
    describeRoute({
      operationId: 'UpdateInstanceOrganizationSettings',
      summary: 'Update instance organization settings',
      description: 'Updates the organization settings of the instance',
      tags: ['Instance Settings'],
      responses: {
        '200': OrganizationSettingsResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
        '403': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      z.strictObject({
        enabled: z.boolean().nullable().exactOptional(),
        max_allowed_memberships: z.int().nullable().exactOptional(),
        admin_delete_enabled: z.boolean().nullable().exactOptional(),
        domains_enabled: z.boolean().nullable().exactOptional(),
        slug_disabled: z.boolean().nullable().exactOptional(),
        domains_enrollment_modes: z
          .array(z.string())
          .meta({
            description:
              "Specify which enrollment modes to enable for your Organization Domains.\nSupported modes are 'automatic_invitation' & 'automatic_suggestion'.",
          })
          .exactOptional(),
        creator_role_id: z
          .string()
          .nullable()
          .meta({
            description:
              'Specify what the default organization role is for an organization creator.',
          })
          .exactOptional(),
        domains_default_role_id: z
          .string()
          .nullable()
          .meta({
            description:
              'Specify what the default organization role is for the organization domains.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
