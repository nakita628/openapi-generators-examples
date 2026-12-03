import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          organization_id: Type.Optional(Type.String()),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({ description: 'The display name of the connection' }),
            provider: Type.Union(
              [
                Type.Literal('saml_custom'),
                Type.Literal('saml_okta'),
                Type.Literal('saml_google'),
                Type.Literal('saml_microsoft'),
                Type.Literal('oidc_custom'),
                Type.Literal('oidc_github_enterprise'),
                Type.Literal('oidc_gitlab'),
              ],
              {
                description:
                  'The identity provider (e.g. saml_custom, oidc_custom, oidc_github_enterprise, oidc_gitlab)',
              },
            ),
            domains: Type.Array(Type.String(), {
              minItems: 1,
              description:
                'Domains associated with the enterprise connection (required; at least one). Values are normalized to lowercase. Each domain must be a valid fully qualified domain name.',
            }),
            organization_id: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Organization ID when the connection is linked to an organization',
                }),
                Type.Null(),
              ]),
            ),
            allow_organization_account_linking: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether this connection supports account linking via organization membership',
                }),
                Type.Null(),
              ]),
            ),
            active: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether the enterprise connection is active. When true, IdP metadata must be provided via the `saml` object.',
                }),
                Type.Null(),
              ]),
            ),
            saml: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    idp_entity_id: Type.Optional(
                      Type.Union([Type.String({ description: 'IdP entity ID' }), Type.Null()]),
                    ),
                    idp_sso_url: Type.Optional(
                      Type.Union([Type.String({ description: 'IdP SSO URL' }), Type.Null()]),
                    ),
                    idp_certificate: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                          deprecated: true,
                        }),
                        Type.Null(),
                      ]),
                    ),
                    idp_certificates: Type.Optional(
                      Type.Array(Type.String(), {
                        minItems: 1,
                        maxItems: 5,
                        description:
                          "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                      }),
                    ),
                    idp_metadata_url: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'URL to IdP metadata' }),
                        Type.Null(),
                      ]),
                    ),
                    idp_metadata: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Raw IdP metadata XML' }),
                        Type.Null(),
                      ]),
                    ),
                    attribute_mapping: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            user_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            email_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          },
                          {
                            additionalProperties: false,
                            description: 'Attribute mapping for SAML attributes',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    allow_subdomains: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    allow_idp_initiated: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    force_authn: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    login_hint: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            mode: Type.Union(
                              [
                                Type.Literal('email_address'),
                                Type.Literal('custom_attribute'),
                                Type.Literal('off'),
                              ],
                              {
                                description:
                                  'Controls the login_hint sent to the IdP on SSO sign-in',
                              },
                            ),
                            source: Type.Optional(
                              Type.String({
                                description:
                                  'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Configuration for the login_hint sent to the IdP on SSO sign-in',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'SAML connection-specific properties. Only applied when the enterprise connection uses SAML (e.g. provider is saml_custom).\nUse this to set IdP configuration, attribute mapping, and other SAML-specific settings at creation time.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            oidc: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    client_id: Type.Optional(
                      Type.Union([Type.String({ description: 'OIDC client ID' }), Type.Null()]),
                    ),
                    client_secret: Type.Optional(
                      Type.Union([Type.String({ description: 'OIDC client secret' }), Type.Null()]),
                    ),
                    discovery_url: Type.Optional(
                      Type.Union([Type.String({ description: 'OIDC discovery URL' }), Type.Null()]),
                    ),
                    auth_url: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'OIDC authorization URL' }),
                        Type.Null(),
                      ]),
                    ),
                    token_url: Type.Optional(
                      Type.Union([Type.String({ description: 'OIDC token URL' }), Type.Null()]),
                    ),
                    user_info_url: Type.Optional(
                      Type.Union([Type.String({ description: 'OIDC userinfo URL' }), Type.Null()]),
                    ),
                    requires_pkce: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description:
                            'Whether PKCE is required (must be true for public clients with no client secret)',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. provider is oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
                  },
                ),
                Type.Null(),
              ]),
            ),
            custom_attributes: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    name: Type.String({
                      minLength: 1,
                      description: 'Display name for the custom attribute',
                    }),
                    key: Type.String({
                      pattern: '^[^_][A-Za-z0-9_-]*$',
                      minLength: 1,
                      description: "Key used to store the attribute in the user's metadata",
                    }),
                    sso_path: Type.Optional(
                      Type.String({
                        description: 'Path to extract the attribute value from SSO claims',
                      }),
                    ),
                    scim_path: Type.Optional(
                      Type.String({
                        description:
                          'GJSON path to extract the attribute value from SCIM user resources',
                      }),
                    ),
                    directory_path: Type.Optional(
                      Type.String({
                        description:
                          'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
                      }),
                    ),
                    multi_valued: Type.Optional(
                      Type.Boolean({
                        description:
                          'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                {
                  description:
                    "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ enterprise_connection_id: Type.String() })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ enterprise_connection_id: Type.String() })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ enterprise_connection_id: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.Union([
                Type.String({ description: 'The display name of the enterprise connection' }),
                Type.Null(),
              ]),
            ),
            domains: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  description:
                    'Domains associated with the enterprise connection. Values are normalized to lowercase.\nEmpty array means ignored (no change); non-empty array means set domains to the given list (replaces existing).',
                }),
                Type.Null(),
              ]),
            ),
            active: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether the enterprise connection is active. When set to true (enabling), any existing verified organization domains for the same domain(s) will be removed so the connection can be enabled.',
                }),
                Type.Null(),
              ]),
            ),
            sync_user_attributes: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Whether to sync user attributes on sign-in' }),
                Type.Null(),
              ]),
            ),
            disable_additional_identifications: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Whether to disable additional identifications' }),
                Type.Null(),
              ]),
            ),
            allow_organization_account_linking: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether this connection supports account linking via organization membership',
                }),
                Type.Null(),
              ]),
            ),
            organization_id: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Organization ID to link to this enterprise connection. Only linking is supported; sending this field sets or changes the linked organization. There is no way to unlink an organization once linked.',
                }),
                Type.Null(),
              ]),
            ),
            saml: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    name: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Display name of the SAML connection' }),
                        Type.Null(),
                      ]),
                    ),
                    idp_entity_id: Type.Optional(
                      Type.Union([Type.String({ description: 'IdP entity ID' }), Type.Null()]),
                    ),
                    idp_sso_url: Type.Optional(
                      Type.Union([Type.String({ description: 'IdP SSO URL' }), Type.Null()]),
                    ),
                    idp_certificate: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                          deprecated: true,
                        }),
                        Type.Null(),
                      ]),
                    ),
                    idp_certificates: Type.Optional(
                      Type.Array(Type.String(), {
                        minItems: 1,
                        maxItems: 5,
                        description:
                          "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                      }),
                    ),
                    idp_metadata_url: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'URL to IdP metadata' }),
                        Type.Null(),
                      ]),
                    ),
                    idp_metadata: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Raw IdP metadata XML' }),
                        Type.Null(),
                      ]),
                    ),
                    attribute_mapping: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            user_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            email_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          },
                          {
                            additionalProperties: false,
                            description: 'Attribute mapping for SAML attributes',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    allow_subdomains: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    allow_idp_initiated: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    force_authn: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    login_hint: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            mode: Type.Union(
                              [
                                Type.Literal('email_address'),
                                Type.Literal('custom_attribute'),
                                Type.Literal('off'),
                              ],
                              {
                                description:
                                  'Controls the login_hint sent to the IdP on SSO sign-in',
                              },
                            ),
                            source: Type.Optional(
                              Type.String({
                                description:
                                  'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Configuration for the login_hint sent to the IdP on SSO sign-in',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'SAML connection-specific properties. Only applied when the enterprise connection uses SAML.\nUse this to update IdP configuration, attribute mapping, and other SAML-specific settings.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            oidc: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    client_id: Type.Optional(
                      Type.Union([Type.String({ description: 'OIDC client ID' }), Type.Null()]),
                    ),
                    client_secret: Type.Optional(
                      Type.Union([Type.String({ description: 'OIDC client secret' }), Type.Null()]),
                    ),
                    discovery_url: Type.Optional(
                      Type.Union([Type.String({ description: 'OIDC discovery URL' }), Type.Null()]),
                    ),
                    auth_url: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'OIDC authorization URL' }),
                        Type.Null(),
                      ]),
                    ),
                    token_url: Type.Optional(
                      Type.Union([Type.String({ description: 'OIDC token URL' }), Type.Null()]),
                    ),
                    user_info_url: Type.Optional(
                      Type.Union([Type.String({ description: 'OIDC userinfo URL' }), Type.Null()]),
                    ),
                    requires_pkce: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description:
                            'Whether PKCE is required (must be true for public clients with no client secret)',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
                  },
                ),
                Type.Null(),
              ]),
            ),
            custom_attributes: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object(
                    {
                      name: Type.String({
                        minLength: 1,
                        description: 'Display name for the custom attribute',
                      }),
                      key: Type.String({
                        pattern: '^[^_][A-Za-z0-9_-]*$',
                        minLength: 1,
                        description: "Key used to store the attribute in the user's metadata",
                      }),
                      sso_path: Type.Optional(
                        Type.String({
                          description: 'Path to extract the attribute value from SSO claims',
                        }),
                      ),
                      scim_path: Type.Optional(
                        Type.String({
                          description:
                            'GJSON path to extract the attribute value from SCIM user resources',
                        }),
                      ),
                      directory_path: Type.Optional(
                        Type.String({
                          description:
                            'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
                        }),
                      ),
                      multi_valued: Type.Optional(
                        Type.Boolean({
                          description:
                            'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  {
                    description:
                      "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ enterprise_connection_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('pending'),
                Type.Literal('success'),
                Type.Literal('failed'),
              ]),
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ enterprise_connection_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
