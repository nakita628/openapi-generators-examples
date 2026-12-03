import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          organization_id: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'The display name of the connection' }),
            provider: Schema.Literals([
              'saml_custom',
              'saml_okta',
              'saml_google',
              'saml_microsoft',
              'oidc_custom',
              'oidc_github_enterprise',
              'oidc_gitlab',
            ]).annotate({
              description:
                'The identity provider (e.g. saml_custom, oidc_custom, oidc_github_enterprise, oidc_gitlab)',
            }),
            domains: Schema.Array(Schema.String)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Domains associated with the enterprise connection (required; at least one). Values are normalized to lowercase. Each domain must be a valid fully qualified domain name.',
              }),
            organization_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Organization ID when the connection is linked to an organization',
              }),
            ),
            allow_organization_account_linking: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Whether this connection supports account linking via organization membership',
              }),
            ),
            active: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Whether the enterprise connection is active. When true, IdP metadata must be provided via the `saml` object.',
              }),
            ),
            saml: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    idp_entity_id: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'IdP entity ID' }),
                    ),
                    idp_sso_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'IdP SSO URL' }),
                    ),
                    idp_certificate: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                        jsonSchemaDeprecated: true,
                      }),
                    ),
                    idp_certificates: Schema.optionalKey(
                      Schema.Array(Schema.String)
                        .check(Schema.isMinLength(1), Schema.isMaxLength(5))
                        .annotate({
                          description:
                            "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                        }),
                    ),
                    idp_metadata_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'URL to IdP metadata' }),
                    ),
                    idp_metadata: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Raw IdP metadata XML',
                      }),
                    ),
                    attribute_mapping: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.StructWithRest(
                          Schema.Struct({
                            user_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            email_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['user_id', 'email_address', 'first_name', 'last_name'].includes(key),
                            ),
                          ),
                        ),
                      ).annotate({ description: 'Attribute mapping for SAML attributes' }),
                    ),
                    allow_subdomains: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                    allow_idp_initiated: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                    force_authn: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                    login_hint: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.StructWithRest(
                          Schema.Struct({
                            mode: Schema.Literals([
                              'email_address',
                              'custom_attribute',
                              'off',
                            ]).annotate({
                              description: 'Controls the login_hint sent to the IdP on SSO sign-in',
                            }),
                            source: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                              }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['mode', 'source'].includes(key)),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Configuration for the login_hint sent to the IdP on SSO sign-in',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'idp_entity_id',
                        'idp_sso_url',
                        'idp_certificate',
                        'idp_certificates',
                        'idp_metadata_url',
                        'idp_metadata',
                        'attribute_mapping',
                        'allow_subdomains',
                        'allow_idp_initiated',
                        'force_authn',
                        'login_hint',
                      ].includes(key),
                    ),
                  ),
                ),
              ).annotate({
                description:
                  'SAML connection-specific properties. Only applied when the enterprise connection uses SAML (e.g. provider is saml_custom).\nUse this to set IdP configuration, attribute mapping, and other SAML-specific settings at creation time.',
              }),
            ),
            oidc: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    client_id: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'OIDC client ID' }),
                    ),
                    client_secret: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'OIDC client secret' }),
                    ),
                    discovery_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'OIDC discovery URL' }),
                    ),
                    auth_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'OIDC authorization URL',
                      }),
                    ),
                    token_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'OIDC token URL' }),
                    ),
                    user_info_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'OIDC userinfo URL' }),
                    ),
                    requires_pkce: Schema.optionalKey(
                      Schema.NullOr(Schema.Boolean).annotate({
                        description:
                          'Whether PKCE is required (must be true for public clients with no client secret)',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'client_id',
                        'client_secret',
                        'discovery_url',
                        'auth_url',
                        'token_url',
                        'user_info_url',
                        'requires_pkce',
                      ].includes(key),
                    ),
                  ),
                ),
              ).annotate({
                description:
                  'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. provider is oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
              }),
            ),
            custom_attributes: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ).annotate({ description: 'Display name for the custom attribute' }),
                    key: Schema.String.check(
                      Schema.isPattern(/^[^_][A-Za-z0-9_-]*$/),
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ).annotate({
                      description: "Key used to store the attribute in the user's metadata",
                    }),
                    sso_path: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Path to extract the attribute value from SSO claims',
                      }),
                    ),
                    scim_path: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'GJSON path to extract the attribute value from SCIM user resources',
                      }),
                    ),
                    directory_path: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
                      }),
                    ),
                    multi_valued: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'name',
                        'key',
                        'sso_path',
                        'scim_path',
                        'directory_path',
                        'multi_valued',
                      ].includes(key),
                    ),
                  ),
                ),
              ).annotate({
                description:
                  "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'provider',
                'domains',
                'organization_id',
                'allow_organization_account_linking',
                'active',
                'saml',
                'oidc',
                'custom_attributes',
              ].includes(key),
            ),
          ),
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
      Schema.toStandardSchemaV1(Schema.Struct({ enterprise_connection_id: Schema.String })),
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
      Schema.toStandardSchemaV1(Schema.Struct({ enterprise_connection_id: Schema.String })),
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
      Schema.toStandardSchemaV1(Schema.Struct({ enterprise_connection_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The display name of the enterprise connection',
              }),
            ),
            domains: Schema.optionalKey(
              Schema.NullOr(Schema.Array(Schema.String)).annotate({
                description:
                  'Domains associated with the enterprise connection. Values are normalized to lowercase.\nEmpty array means ignored (no change); non-empty array means set domains to the given list (replaces existing).',
              }),
            ),
            active: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Whether the enterprise connection is active. When set to true (enabling), any existing verified organization domains for the same domain(s) will be removed so the connection can be enabled.',
              }),
            ),
            sync_user_attributes: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Whether to sync user attributes on sign-in',
              }),
            ),
            disable_additional_identifications: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Whether to disable additional identifications',
              }),
            ),
            allow_organization_account_linking: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Whether this connection supports account linking via organization membership',
              }),
            ),
            organization_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Organization ID to link to this enterprise connection. Only linking is supported; sending this field sets or changes the linked organization. There is no way to unlink an organization once linked.',
              }),
            ),
            saml: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Display name of the SAML connection',
                      }),
                    ),
                    idp_entity_id: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'IdP entity ID' }),
                    ),
                    idp_sso_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'IdP SSO URL' }),
                    ),
                    idp_certificate: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                        jsonSchemaDeprecated: true,
                      }),
                    ),
                    idp_certificates: Schema.optionalKey(
                      Schema.Array(Schema.String)
                        .check(Schema.isMinLength(1), Schema.isMaxLength(5))
                        .annotate({
                          description:
                            "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                        }),
                    ),
                    idp_metadata_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'URL to IdP metadata' }),
                    ),
                    idp_metadata: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Raw IdP metadata XML',
                      }),
                    ),
                    attribute_mapping: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.StructWithRest(
                          Schema.Struct({
                            user_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            email_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['user_id', 'email_address', 'first_name', 'last_name'].includes(key),
                            ),
                          ),
                        ),
                      ).annotate({ description: 'Attribute mapping for SAML attributes' }),
                    ),
                    allow_subdomains: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                    allow_idp_initiated: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                    force_authn: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                    login_hint: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.StructWithRest(
                          Schema.Struct({
                            mode: Schema.Literals([
                              'email_address',
                              'custom_attribute',
                              'off',
                            ]).annotate({
                              description: 'Controls the login_hint sent to the IdP on SSO sign-in',
                            }),
                            source: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                              }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['mode', 'source'].includes(key)),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Configuration for the login_hint sent to the IdP on SSO sign-in',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'name',
                        'idp_entity_id',
                        'idp_sso_url',
                        'idp_certificate',
                        'idp_certificates',
                        'idp_metadata_url',
                        'idp_metadata',
                        'attribute_mapping',
                        'allow_subdomains',
                        'allow_idp_initiated',
                        'force_authn',
                        'login_hint',
                      ].includes(key),
                    ),
                  ),
                ),
              ).annotate({
                description:
                  'SAML connection-specific properties. Only applied when the enterprise connection uses SAML.\nUse this to update IdP configuration, attribute mapping, and other SAML-specific settings.',
              }),
            ),
            oidc: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    client_id: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'OIDC client ID' }),
                    ),
                    client_secret: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'OIDC client secret' }),
                    ),
                    discovery_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'OIDC discovery URL' }),
                    ),
                    auth_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'OIDC authorization URL',
                      }),
                    ),
                    token_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'OIDC token URL' }),
                    ),
                    user_info_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'OIDC userinfo URL' }),
                    ),
                    requires_pkce: Schema.optionalKey(
                      Schema.NullOr(Schema.Boolean).annotate({
                        description:
                          'Whether PKCE is required (must be true for public clients with no client secret)',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'client_id',
                        'client_secret',
                        'discovery_url',
                        'auth_url',
                        'token_url',
                        'user_info_url',
                        'requires_pkce',
                      ].includes(key),
                    ),
                  ),
                ),
              ).annotate({
                description:
                  'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
              }),
            ),
            custom_attributes: Schema.optionalKey(
              Schema.NullOr(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).annotate({ description: 'Display name for the custom attribute' }),
                      key: Schema.String.check(
                        Schema.isPattern(/^[^_][A-Za-z0-9_-]*$/),
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).annotate({
                        description: "Key used to store the attribute in the user's metadata",
                      }),
                      sso_path: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Path to extract the attribute value from SSO claims',
                        }),
                      ),
                      scim_path: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'GJSON path to extract the attribute value from SCIM user resources',
                        }),
                      ),
                      directory_path: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
                        }),
                      ),
                      multi_valued: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'name',
                          'key',
                          'sso_path',
                          'scim_path',
                          'directory_path',
                          'multi_valued',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ).annotate({
                description:
                  "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'domains',
                'active',
                'sync_user_attributes',
                'disable_additional_identifications',
                'allow_organization_account_linking',
                'organization_id',
                'saml',
                'oidc',
                'custom_attributes',
              ].includes(key),
            ),
          ),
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
      Schema.toStandardSchemaV1(Schema.Struct({ enterprise_connection_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['pending', 'success', 'failed']))),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
      Schema.toStandardSchemaV1(Schema.Struct({ enterprise_connection_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
