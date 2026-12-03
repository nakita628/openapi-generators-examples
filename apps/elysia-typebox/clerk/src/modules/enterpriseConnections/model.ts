import { t, type UnwrapSchema } from 'elysia'

export const EnterpriseConnectionsModel = {
  ListEnterpriseConnectionsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    organization_id: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
  }),
  CreateEnterpriseConnectionBody: t.Object(
    {
      name: t.String({ description: 'The display name of the connection' }),
      provider: t.UnionEnum(
        [
          'saml_custom',
          'saml_okta',
          'saml_google',
          'saml_microsoft',
          'oidc_custom',
          'oidc_github_enterprise',
          'oidc_gitlab',
        ],
        {
          description:
            'The identity provider (e.g. saml_custom, oidc_custom, oidc_github_enterprise, oidc_gitlab)',
          default: undefined,
        },
      ),
      domains: t.Array(t.String(), {
        minItems: 1,
        description:
          'Domains associated with the enterprise connection (required; at least one). Values are normalized to lowercase. Each domain must be a valid fully qualified domain name.',
      }),
      organization_id: t.Optional(
        t.Union([
          t.String({
            description: 'Organization ID when the connection is linked to an organization',
          }),
          t.Null(),
        ]),
      ),
      allow_organization_account_linking: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether this connection supports account linking via organization membership',
          }),
          t.Null(),
        ]),
      ),
      active: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether the enterprise connection is active. When true, IdP metadata must be provided via the `saml` object.',
          }),
          t.Null(),
        ]),
      ),
      saml: t.Optional(
        t.Union([
          t.Object(
            {
              idp_entity_id: t.Optional(
                t.Union([t.String({ description: 'IdP entity ID' }), t.Null()]),
              ),
              idp_sso_url: t.Optional(
                t.Union([t.String({ description: 'IdP SSO URL' }), t.Null()]),
              ),
              idp_certificate: t.Optional(
                t.Union([
                  t.String({
                    description:
                      "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                    deprecated: true,
                  }),
                  t.Null(),
                ]),
              ),
              idp_certificates: t.Optional(
                t.Array(t.String(), {
                  minItems: 1,
                  maxItems: 5,
                  description:
                    "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                }),
              ),
              idp_metadata_url: t.Optional(
                t.Union([t.String({ description: 'URL to IdP metadata' }), t.Null()]),
              ),
              idp_metadata: t.Optional(
                t.Union([t.String({ description: 'Raw IdP metadata XML' }), t.Null()]),
              ),
              attribute_mapping: t.Optional(
                t.Union([
                  t.Object(
                    {
                      user_id: t.Optional(t.Union([t.String(), t.Null()])),
                      email_address: t.Optional(t.Union([t.String(), t.Null()])),
                      first_name: t.Optional(t.Union([t.String(), t.Null()])),
                      last_name: t.Optional(t.Union([t.String(), t.Null()])),
                    },
                    {
                      additionalProperties: false,
                      description: 'Attribute mapping for SAML attributes',
                    },
                  ),
                  t.Null(),
                ]),
              ),
              allow_subdomains: t.Optional(t.Union([t.Boolean(), t.Null()])),
              allow_idp_initiated: t.Optional(t.Union([t.Boolean(), t.Null()])),
              force_authn: t.Optional(t.Union([t.Boolean(), t.Null()])),
              login_hint: t.Optional(
                t.Union([
                  t.Object(
                    {
                      mode: t.UnionEnum(['email_address', 'custom_attribute', 'off'], {
                        description: 'Controls the login_hint sent to the IdP on SSO sign-in',
                        default: undefined,
                      }),
                      source: t.Optional(
                        t.String({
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
                  t.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description:
                'SAML connection-specific properties. Only applied when the enterprise connection uses SAML (e.g. provider is saml_custom).\nUse this to set IdP configuration, attribute mapping, and other SAML-specific settings at creation time.',
            },
          ),
          t.Null(),
        ]),
      ),
      oidc: t.Optional(
        t.Union([
          t.Object(
            {
              client_id: t.Optional(
                t.Union([t.String({ description: 'OIDC client ID' }), t.Null()]),
              ),
              client_secret: t.Optional(
                t.Union([t.String({ description: 'OIDC client secret' }), t.Null()]),
              ),
              discovery_url: t.Optional(
                t.Union([t.String({ description: 'OIDC discovery URL' }), t.Null()]),
              ),
              auth_url: t.Optional(
                t.Union([t.String({ description: 'OIDC authorization URL' }), t.Null()]),
              ),
              token_url: t.Optional(
                t.Union([t.String({ description: 'OIDC token URL' }), t.Null()]),
              ),
              user_info_url: t.Optional(
                t.Union([t.String({ description: 'OIDC userinfo URL' }), t.Null()]),
              ),
              requires_pkce: t.Optional(
                t.Union([
                  t.Boolean({
                    description:
                      'Whether PKCE is required (must be true for public clients with no client secret)',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description:
                'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. provider is oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
            },
          ),
          t.Null(),
        ]),
      ),
      custom_attributes: t.Optional(
        t.Array(
          t.Object(
            {
              name: t.String({
                minLength: 1,
                description: 'Display name for the custom attribute',
              }),
              key: t.String({
                pattern: '^[^_][A-Za-z0-9_-]*$',
                minLength: 1,
                description: "Key used to store the attribute in the user's metadata",
              }),
              sso_path: t.Optional(
                t.String({ description: 'Path to extract the attribute value from SSO claims' }),
              ),
              scim_path: t.Optional(
                t.String({
                  description: 'GJSON path to extract the attribute value from SCIM user resources',
                }),
              ),
              directory_path: t.Optional(
                t.String({
                  description:
                    'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
                }),
              ),
              multi_valued: t.Optional(
                t.Boolean({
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
  GetEnterpriseConnectionParams: t.Object({ enterprise_connection_id: t.String() }),
  DeleteEnterpriseConnectionParams: t.Object({ enterprise_connection_id: t.String() }),
  UpdateEnterpriseConnectionParams: t.Object({ enterprise_connection_id: t.String() }),
  UpdateEnterpriseConnectionBody: t.Object(
    {
      name: t.Optional(
        t.Union([
          t.String({ description: 'The display name of the enterprise connection' }),
          t.Null(),
        ]),
      ),
      domains: t.Optional(
        t.Union([
          t.Array(t.String(), {
            description:
              'Domains associated with the enterprise connection. Values are normalized to lowercase.\nEmpty array means ignored (no change); non-empty array means set domains to the given list (replaces existing).',
          }),
          t.Null(),
        ]),
      ),
      active: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether the enterprise connection is active. When set to true (enabling), any existing verified organization domains for the same domain(s) will be removed so the connection can be enabled.',
          }),
          t.Null(),
        ]),
      ),
      sync_user_attributes: t.Optional(
        t.Union([
          t.Boolean({ description: 'Whether to sync user attributes on sign-in' }),
          t.Null(),
        ]),
      ),
      disable_additional_identifications: t.Optional(
        t.Union([
          t.Boolean({ description: 'Whether to disable additional identifications' }),
          t.Null(),
        ]),
      ),
      allow_organization_account_linking: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether this connection supports account linking via organization membership',
          }),
          t.Null(),
        ]),
      ),
      organization_id: t.Optional(
        t.Union([
          t.String({
            description:
              'Organization ID to link to this enterprise connection. Only linking is supported; sending this field sets or changes the linked organization. There is no way to unlink an organization once linked.',
          }),
          t.Null(),
        ]),
      ),
      saml: t.Optional(
        t.Union([
          t.Object(
            {
              name: t.Optional(
                t.Union([
                  t.String({ description: 'Display name of the SAML connection' }),
                  t.Null(),
                ]),
              ),
              idp_entity_id: t.Optional(
                t.Union([t.String({ description: 'IdP entity ID' }), t.Null()]),
              ),
              idp_sso_url: t.Optional(
                t.Union([t.String({ description: 'IdP SSO URL' }), t.Null()]),
              ),
              idp_certificate: t.Optional(
                t.Union([
                  t.String({
                    description:
                      "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                    deprecated: true,
                  }),
                  t.Null(),
                ]),
              ),
              idp_certificates: t.Optional(
                t.Array(t.String(), {
                  minItems: 1,
                  maxItems: 5,
                  description:
                    "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                }),
              ),
              idp_metadata_url: t.Optional(
                t.Union([t.String({ description: 'URL to IdP metadata' }), t.Null()]),
              ),
              idp_metadata: t.Optional(
                t.Union([t.String({ description: 'Raw IdP metadata XML' }), t.Null()]),
              ),
              attribute_mapping: t.Optional(
                t.Union([
                  t.Object(
                    {
                      user_id: t.Optional(t.Union([t.String(), t.Null()])),
                      email_address: t.Optional(t.Union([t.String(), t.Null()])),
                      first_name: t.Optional(t.Union([t.String(), t.Null()])),
                      last_name: t.Optional(t.Union([t.String(), t.Null()])),
                    },
                    {
                      additionalProperties: false,
                      description: 'Attribute mapping for SAML attributes',
                    },
                  ),
                  t.Null(),
                ]),
              ),
              allow_subdomains: t.Optional(t.Union([t.Boolean(), t.Null()])),
              allow_idp_initiated: t.Optional(t.Union([t.Boolean(), t.Null()])),
              force_authn: t.Optional(t.Union([t.Boolean(), t.Null()])),
              login_hint: t.Optional(
                t.Union([
                  t.Object(
                    {
                      mode: t.UnionEnum(['email_address', 'custom_attribute', 'off'], {
                        description: 'Controls the login_hint sent to the IdP on SSO sign-in',
                        default: undefined,
                      }),
                      source: t.Optional(
                        t.String({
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
                  t.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description:
                'SAML connection-specific properties. Only applied when the enterprise connection uses SAML.\nUse this to update IdP configuration, attribute mapping, and other SAML-specific settings.',
            },
          ),
          t.Null(),
        ]),
      ),
      oidc: t.Optional(
        t.Union([
          t.Object(
            {
              client_id: t.Optional(
                t.Union([t.String({ description: 'OIDC client ID' }), t.Null()]),
              ),
              client_secret: t.Optional(
                t.Union([t.String({ description: 'OIDC client secret' }), t.Null()]),
              ),
              discovery_url: t.Optional(
                t.Union([t.String({ description: 'OIDC discovery URL' }), t.Null()]),
              ),
              auth_url: t.Optional(
                t.Union([t.String({ description: 'OIDC authorization URL' }), t.Null()]),
              ),
              token_url: t.Optional(
                t.Union([t.String({ description: 'OIDC token URL' }), t.Null()]),
              ),
              user_info_url: t.Optional(
                t.Union([t.String({ description: 'OIDC userinfo URL' }), t.Null()]),
              ),
              requires_pkce: t.Optional(
                t.Union([
                  t.Boolean({
                    description:
                      'Whether PKCE is required (must be true for public clients with no client secret)',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description:
                'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
            },
          ),
          t.Null(),
        ]),
      ),
      custom_attributes: t.Optional(
        t.Union([
          t.Array(
            t.Object(
              {
                name: t.String({
                  minLength: 1,
                  description: 'Display name for the custom attribute',
                }),
                key: t.String({
                  pattern: '^[^_][A-Za-z0-9_-]*$',
                  minLength: 1,
                  description: "Key used to store the attribute in the user's metadata",
                }),
                sso_path: t.Optional(
                  t.String({ description: 'Path to extract the attribute value from SSO claims' }),
                ),
                scim_path: t.Optional(
                  t.String({
                    description:
                      'GJSON path to extract the attribute value from SCIM user resources',
                  }),
                ),
                directory_path: t.Optional(
                  t.String({
                    description:
                      'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
                  }),
                ),
                multi_valued: t.Optional(
                  t.Boolean({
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
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  ListEnterpriseConnectionTestRunsParams: t.Object({ enterprise_connection_id: t.String() }),
  ListEnterpriseConnectionTestRunsQuery: t.Object({
    status: t.Optional(
      t.Array(t.UnionEnum(['pending', 'success', 'failed'], { default: undefined })),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  CreateEnterpriseConnectionTestRunParams: t.Object({ enterprise_connection_id: t.String() }),
} as const

export type EnterpriseConnectionsModel = {
  [k in keyof typeof EnterpriseConnectionsModel]: UnwrapSchema<
    (typeof EnterpriseConnectionsModel)[k]
  >
}
