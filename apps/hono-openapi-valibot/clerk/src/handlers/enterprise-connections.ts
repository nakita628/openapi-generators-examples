import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        organization_id: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.strictObject({
        name: v.pipe(v.string(), v.description('The display name of the connection')),
        provider: v.pipe(
          v.picklist([
            'saml_custom',
            'saml_okta',
            'saml_google',
            'saml_microsoft',
            'oidc_custom',
            'oidc_github_enterprise',
            'oidc_gitlab',
          ]),
          v.description(
            'The identity provider (e.g. saml_custom, oidc_custom, oidc_github_enterprise, oidc_gitlab)',
          ),
        ),
        domains: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description(
            'Domains associated with the enterprise connection (required; at least one). Values are normalized to lowercase. Each domain must be a valid fully qualified domain name.',
          ),
        ),
        organization_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Organization ID when the connection is linked to an organization'),
          ),
        ),
        allow_organization_account_linking: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this connection supports account linking via organization membership',
            ),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the enterprise connection is active. When true, IdP metadata must be provided via the `saml` object.',
            ),
          ),
        ),
        saml: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  idp_entity_id: v.pipe(v.nullable(v.string()), v.description('IdP entity ID')),
                  idp_sso_url: v.pipe(v.nullable(v.string()), v.description('IdP SSO URL')),
                  idp_certificate: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                  idp_certificates: v.pipe(
                    v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(5)),
                    v.description(
                      "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                    ),
                  ),
                  idp_metadata_url: v.pipe(
                    v.nullable(v.string()),
                    v.description('URL to IdP metadata'),
                  ),
                  idp_metadata: v.pipe(
                    v.nullable(v.string()),
                    v.description('Raw IdP metadata XML'),
                  ),
                  attribute_mapping: v.pipe(
                    v.nullable(
                      v.partial(
                        v.strictObject({
                          user_id: v.nullable(v.string()),
                          email_address: v.nullable(v.string()),
                          first_name: v.nullable(v.string()),
                          last_name: v.nullable(v.string()),
                        }),
                      ),
                    ),
                    v.description('Attribute mapping for SAML attributes'),
                  ),
                  allow_subdomains: v.nullable(v.boolean()),
                  allow_idp_initiated: v.nullable(v.boolean()),
                  force_authn: v.nullable(v.boolean()),
                  login_hint: v.pipe(
                    v.nullable(
                      v.strictObject({
                        mode: v.pipe(
                          v.picklist(['email_address', 'custom_attribute', 'off']),
                          v.description('Controls the login_hint sent to the IdP on SSO sign-in'),
                        ),
                        source: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Configuration for the login_hint sent to the IdP on SSO sign-in',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'SAML connection-specific properties. Only applied when the enterprise connection uses SAML (e.g. provider is saml_custom).\nUse this to set IdP configuration, attribute mapping, and other SAML-specific settings at creation time.',
            ),
          ),
        ),
        oidc: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  client_id: v.pipe(v.nullable(v.string()), v.description('OIDC client ID')),
                  client_secret: v.pipe(
                    v.nullable(v.string()),
                    v.description('OIDC client secret'),
                  ),
                  discovery_url: v.pipe(
                    v.nullable(v.string()),
                    v.description('OIDC discovery URL'),
                  ),
                  auth_url: v.pipe(v.nullable(v.string()), v.description('OIDC authorization URL')),
                  token_url: v.pipe(v.nullable(v.string()), v.description('OIDC token URL')),
                  user_info_url: v.pipe(v.nullable(v.string()), v.description('OIDC userinfo URL')),
                  requires_pkce: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'Whether PKCE is required (must be true for public clients with no client secret)',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. provider is oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
            ),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.array(
              v.strictObject({
                name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description('Display name for the custom attribute'),
                ),
                key: v.pipe(
                  v.pipe(v.string(), v.regex(/^[^_][A-Za-z0-9_-]*$/), v.minCodePoints(1)),
                  v.description("Key used to store the attribute in the user's metadata"),
                ),
                sso_path: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Path to extract the attribute value from SSO claims'),
                  ),
                ),
                scim_path: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'GJSON path to extract the attribute value from SCIM user resources',
                    ),
                  ),
                ),
                directory_path: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
                    ),
                  ),
                ),
                multi_valued: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
                    ),
                  ),
                ),
              }),
            ),
            v.description(
              "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
            ),
          ),
        ),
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
    validator('param', v.object({ enterprise_connection_id: v.string() })),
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
    validator('param', v.object({ enterprise_connection_id: v.string() })),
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
    validator('param', v.object({ enterprise_connection_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          name: v.pipe(
            v.nullable(v.string()),
            v.description('The display name of the enterprise connection'),
          ),
          domains: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Domains associated with the enterprise connection. Values are normalized to lowercase.\nEmpty array means ignored (no change); non-empty array means set domains to the given list (replaces existing).',
            ),
          ),
          active: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the enterprise connection is active. When set to true (enabling), any existing verified organization domains for the same domain(s) will be removed so the connection can be enabled.',
            ),
          ),
          sync_user_attributes: v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to sync user attributes on sign-in'),
          ),
          disable_additional_identifications: v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to disable additional identifications'),
          ),
          allow_organization_account_linking: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this connection supports account linking via organization membership',
            ),
          ),
          organization_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Organization ID to link to this enterprise connection. Only linking is supported; sending this field sets or changes the linked organization. There is no way to unlink an organization once linked.',
            ),
          ),
          saml: v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('Display name of the SAML connection'),
                  ),
                  idp_entity_id: v.pipe(v.nullable(v.string()), v.description('IdP entity ID')),
                  idp_sso_url: v.pipe(v.nullable(v.string()), v.description('IdP SSO URL')),
                  idp_certificate: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                  idp_certificates: v.pipe(
                    v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(5)),
                    v.description(
                      "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                    ),
                  ),
                  idp_metadata_url: v.pipe(
                    v.nullable(v.string()),
                    v.description('URL to IdP metadata'),
                  ),
                  idp_metadata: v.pipe(
                    v.nullable(v.string()),
                    v.description('Raw IdP metadata XML'),
                  ),
                  attribute_mapping: v.pipe(
                    v.nullable(
                      v.partial(
                        v.strictObject({
                          user_id: v.nullable(v.string()),
                          email_address: v.nullable(v.string()),
                          first_name: v.nullable(v.string()),
                          last_name: v.nullable(v.string()),
                        }),
                      ),
                    ),
                    v.description('Attribute mapping for SAML attributes'),
                  ),
                  allow_subdomains: v.nullable(v.boolean()),
                  allow_idp_initiated: v.nullable(v.boolean()),
                  force_authn: v.nullable(v.boolean()),
                  login_hint: v.pipe(
                    v.nullable(
                      v.strictObject({
                        mode: v.pipe(
                          v.picklist(['email_address', 'custom_attribute', 'off']),
                          v.description('Controls the login_hint sent to the IdP on SSO sign-in'),
                        ),
                        source: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Configuration for the login_hint sent to the IdP on SSO sign-in',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'SAML connection-specific properties. Only applied when the enterprise connection uses SAML.\nUse this to update IdP configuration, attribute mapping, and other SAML-specific settings.',
            ),
          ),
          oidc: v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  client_id: v.pipe(v.nullable(v.string()), v.description('OIDC client ID')),
                  client_secret: v.pipe(
                    v.nullable(v.string()),
                    v.description('OIDC client secret'),
                  ),
                  discovery_url: v.pipe(
                    v.nullable(v.string()),
                    v.description('OIDC discovery URL'),
                  ),
                  auth_url: v.pipe(v.nullable(v.string()), v.description('OIDC authorization URL')),
                  token_url: v.pipe(v.nullable(v.string()), v.description('OIDC token URL')),
                  user_info_url: v.pipe(v.nullable(v.string()), v.description('OIDC userinfo URL')),
                  requires_pkce: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'Whether PKCE is required (must be true for public clients with no client secret)',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
            ),
          ),
          custom_attributes: v.pipe(
            v.nullable(
              v.array(
                v.strictObject({
                  name: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.description('Display name for the custom attribute'),
                  ),
                  key: v.pipe(
                    v.pipe(v.string(), v.regex(/^[^_][A-Za-z0-9_-]*$/), v.minCodePoints(1)),
                    v.description("Key used to store the attribute in the user's metadata"),
                  ),
                  sso_path: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Path to extract the attribute value from SSO claims'),
                    ),
                  ),
                  scim_path: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'GJSON path to extract the attribute value from SCIM user resources',
                      ),
                    ),
                  ),
                  directory_path: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
                      ),
                    ),
                  ),
                  multi_valued: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
                      ),
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ enterprise_connection_id: v.string() })),
    validator(
      'query',
      v.object({
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['pending', 'success', 'failed'])),
          ),
        ),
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
    validator('param', v.object({ enterprise_connection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
