import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  DeletedObjectResponse,
  PaymentRequiredResponse,
  EnterpriseConnectionsResponse,
  EnterpriseConnectionResponse,
  EnterpriseConnectionTestRunsResponse,
  EnterpriseConnectionTestRunResponse,
} from '../components'

export const enterpriseConnectionsHandler = new Hono()
  .get(
    '/enterprise_connections',
    describeRoute({
      operationId: 'ListEnterpriseConnections',
      summary: 'List enterprise connections',
      description:
        'Returns the list of enterprise connections for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.',
      tags: ['Enterprise Connections'],
      responses: {
        '200': EnterpriseConnectionsResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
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
        'organization_id?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise_connections',
    describeRoute({
      operationId: 'CreateEnterpriseConnection',
      summary: 'Create an enterprise connection',
      description: 'Create a new enterprise connection.',
      tags: ['Enterprise Connections'],
      responses: {
        '201': EnterpriseConnectionResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      type({
        name: type('string').describe('The display name of the connection'),
        provider: type(
          "'saml_custom' | 'saml_okta' | 'saml_google' | 'saml_microsoft' | 'oidc_custom' | 'oidc_github_enterprise' | 'oidc_gitlab'",
        ).describe(
          'The identity provider (e.g. saml_custom, oidc_custom, oidc_github_enterprise, oidc_gitlab)',
        ),
        domains: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'Domains associated with the enterprise connection (required; at least one). Values are normalized to lowercase. Each domain must be a valid fully qualified domain name.',
          ),
        'organization_id?': type('string | null').describe(
          'Organization ID when the connection is linked to an organization',
        ),
        'allow_organization_account_linking?': type('boolean | null').describe(
          'Whether this connection supports account linking via organization membership',
        ),
        'active?': type('boolean | null').describe(
          'Whether the enterprise connection is active. When true, IdP metadata must be provided via the `saml` object.',
        ),
        'saml?': type(
          type({
            'idp_entity_id?': type('string | null').describe('IdP entity ID'),
            'idp_sso_url?': type('string | null').describe('IdP SSO URL'),
            'idp_certificate?': type('string | null').describe(
              "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
            ),
            'idp_certificates?': type('string[]')
              .and(type('1 <= unknown[] <= 5'))
              .describe(
                "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
              ),
            'idp_metadata_url?': type('string | null').describe('URL to IdP metadata'),
            'idp_metadata?': type('string | null').describe('Raw IdP metadata XML'),
            'attribute_mapping?': type(
              type({
                'user_id?': 'string | null',
                'email_address?': 'string | null',
                'first_name?': 'string | null',
                'last_name?': 'string | null',
                '+': 'reject',
              }),
            )
              .or('null')
              .describe('Attribute mapping for SAML attributes'),
            'allow_subdomains?': 'boolean | null',
            'allow_idp_initiated?': 'boolean | null',
            'force_authn?': 'boolean | null',
            'login_hint?': type(
              type({
                mode: type("'email_address' | 'custom_attribute' | 'off'").describe(
                  'Controls the login_hint sent to the IdP on SSO sign-in',
                ),
                'source?': type('string').describe(
                  'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                ),
                '+': 'reject',
              }),
            )
              .or('null')
              .describe('Configuration for the login_hint sent to the IdP on SSO sign-in'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe(
            'SAML connection-specific properties. Only applied when the enterprise connection uses SAML (e.g. provider is saml_custom).\nUse this to set IdP configuration, attribute mapping, and other SAML-specific settings at creation time.',
          ),
        'oidc?': type(
          type({
            'client_id?': type('string | null').describe('OIDC client ID'),
            'client_secret?': type('string | null').describe('OIDC client secret'),
            'discovery_url?': type('string | null').describe('OIDC discovery URL'),
            'auth_url?': type('string | null').describe('OIDC authorization URL'),
            'token_url?': type('string | null').describe('OIDC token URL'),
            'user_info_url?': type('string | null').describe('OIDC userinfo URL'),
            'requires_pkce?': type('boolean | null').describe(
              'Whether PKCE is required (must be true for public clients with no client secret)',
            ),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe(
            'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. provider is oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
          ),
        'custom_attributes?': type(
          type({
            name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('Display name for the custom attribute'),
            key: type('string')
              .and(/^[^_][A-Za-z0-9_-]*$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe("Key used to store the attribute in the user's metadata"),
            'sso_path?': type('string').describe(
              'Path to extract the attribute value from SSO claims',
            ),
            'scim_path?': type('string').describe(
              'GJSON path to extract the attribute value from SCIM user resources',
            ),
            'directory_path?': type('string').describe(
              'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
            ),
            'multi_valued?': type('boolean').describe(
              'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
            ),
            '+': 'reject',
          }),
        )
          .array()
          .describe(
            "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise_connections/:enterprise_connection_id',
    describeRoute({
      operationId: 'GetEnterpriseConnection',
      summary: 'Retrieve an enterprise connection',
      description:
        'Fetches the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.',
      tags: ['Enterprise Connections'],
      responses: {
        '200': EnterpriseConnectionResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', type({ enterprise_connection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprise_connections/:enterprise_connection_id',
    describeRoute({
      operationId: 'DeleteEnterpriseConnection',
      summary: 'Delete an enterprise connection',
      description:
        'Deletes the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.',
      tags: ['Enterprise Connections'],
      responses: {
        '200': DeletedObjectResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', type({ enterprise_connection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/enterprise_connections/:enterprise_connection_id',
    describeRoute({
      operationId: 'UpdateEnterpriseConnection',
      summary: 'Update an enterprise connection',
      description:
        "Updates the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.\nWhen enabling the connection (setting `active` to true), any existing verified organization domains that match the connection's domains (e.g. used for enrollment modes like automatic invitation) may be deleted so the connection can be enabled.",
      tags: ['Enterprise Connections'],
      responses: {
        '200': EnterpriseConnectionResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', type({ enterprise_connection_id: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string | null').describe('The display name of the enterprise connection'),
        'domains?': type('string[] | null').describe(
          'Domains associated with the enterprise connection. Values are normalized to lowercase.\nEmpty array means ignored (no change); non-empty array means set domains to the given list (replaces existing).',
        ),
        'active?': type('boolean | null').describe(
          'Whether the enterprise connection is active. When set to true (enabling), any existing verified organization domains for the same domain(s) will be removed so the connection can be enabled.',
        ),
        'sync_user_attributes?': type('boolean | null').describe(
          'Whether to sync user attributes on sign-in',
        ),
        'disable_additional_identifications?': type('boolean | null').describe(
          'Whether to disable additional identifications',
        ),
        'allow_organization_account_linking?': type('boolean | null').describe(
          'Whether this connection supports account linking via organization membership',
        ),
        'organization_id?': type('string | null').describe(
          'Organization ID to link to this enterprise connection. Only linking is supported; sending this field sets or changes the linked organization. There is no way to unlink an organization once linked.',
        ),
        'saml?': type(
          type({
            'name?': type('string | null').describe('Display name of the SAML connection'),
            'idp_entity_id?': type('string | null').describe('IdP entity ID'),
            'idp_sso_url?': type('string | null').describe('IdP SSO URL'),
            'idp_certificate?': type('string | null').describe(
              "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
            ),
            'idp_certificates?': type('string[]')
              .and(type('1 <= unknown[] <= 5'))
              .describe(
                "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
              ),
            'idp_metadata_url?': type('string | null').describe('URL to IdP metadata'),
            'idp_metadata?': type('string | null').describe('Raw IdP metadata XML'),
            'attribute_mapping?': type(
              type({
                'user_id?': 'string | null',
                'email_address?': 'string | null',
                'first_name?': 'string | null',
                'last_name?': 'string | null',
                '+': 'reject',
              }),
            )
              .or('null')
              .describe('Attribute mapping for SAML attributes'),
            'allow_subdomains?': 'boolean | null',
            'allow_idp_initiated?': 'boolean | null',
            'force_authn?': 'boolean | null',
            'login_hint?': type(
              type({
                mode: type("'email_address' | 'custom_attribute' | 'off'").describe(
                  'Controls the login_hint sent to the IdP on SSO sign-in',
                ),
                'source?': type('string').describe(
                  'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                ),
                '+': 'reject',
              }),
            )
              .or('null')
              .describe('Configuration for the login_hint sent to the IdP on SSO sign-in'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe(
            'SAML connection-specific properties. Only applied when the enterprise connection uses SAML.\nUse this to update IdP configuration, attribute mapping, and other SAML-specific settings.',
          ),
        'oidc?': type(
          type({
            'client_id?': type('string | null').describe('OIDC client ID'),
            'client_secret?': type('string | null').describe('OIDC client secret'),
            'discovery_url?': type('string | null').describe('OIDC discovery URL'),
            'auth_url?': type('string | null').describe('OIDC authorization URL'),
            'token_url?': type('string | null').describe('OIDC token URL'),
            'user_info_url?': type('string | null').describe('OIDC userinfo URL'),
            'requires_pkce?': type('boolean | null').describe(
              'Whether PKCE is required (must be true for public clients with no client secret)',
            ),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe(
            'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
          ),
        'custom_attributes?': type(
          type(
            type({
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('Display name for the custom attribute'),
              key: type('string')
                .and(/^[^_][A-Za-z0-9_-]*$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe("Key used to store the attribute in the user's metadata"),
              'sso_path?': type('string').describe(
                'Path to extract the attribute value from SSO claims',
              ),
              'scim_path?': type('string').describe(
                'GJSON path to extract the attribute value from SCIM user resources',
              ),
              'directory_path?': type('string').describe(
                'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
              ),
              'multi_valued?': type('boolean').describe(
                'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
              ),
              '+': 'reject',
            }),
          ).array(),
        )
          .or('null')
          .describe(
            "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise_connections/:enterprise_connection_id/test_runs',
    describeRoute({
      operationId: 'ListEnterpriseConnectionTestRuns',
      summary: 'List enterprise connection test runs',
      description:
        'Returns a paginated list of SAML or OIDC debug test runs for an enterprise connection.',
      tags: ['Enterprise Connections'],
      responses: {
        '200': EnterpriseConnectionTestRunsResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', type({ enterprise_connection_id: 'string' })),
    validator(
      'query',
      type({
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pending' | 'success' | 'failed'").array(),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise_connections/:enterprise_connection_id/test_runs',
    describeRoute({
      operationId: 'CreateEnterpriseConnectionTestRun',
      summary: 'Create an enterprise connection test run',
      description: 'Returns a short-lived URL that starts the IdP test flow for this connection.',
      tags: ['Enterprise Connections'],
      responses: {
        '200': EnterpriseConnectionTestRunResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', type({ enterprise_connection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
