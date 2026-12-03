import { t, type UnwrapSchema } from 'elysia'

export const SamlConnectionsModel = {
  ListSAMLConnectionsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    query: t.Optional(t.String()),
    order_by: t.Optional(t.String()),
    organization_id: t.Optional(t.Array(t.String())),
  }),
  CreateSAMLConnectionBody: t.Union([t.Unknown(), t.Unknown()]),
  GetSAMLConnectionParams: t.Object({ saml_connection_id: t.String() }),
  DeleteSAMLConnectionParams: t.Object({ saml_connection_id: t.String() }),
  UpdateSAMLConnectionParams: t.Object({ saml_connection_id: t.String() }),
  UpdateSAMLConnectionBody: t.Object(
    {
      name: t.Optional(
        t.Union([t.String({ description: 'The name of the new SAML Connection' }), t.Null()]),
      ),
      domain: t.Optional(
        t.Union([
          t.String({
            description: 'The domain to use for the new SAML Connection',
            deprecated: true,
          }),
          t.Null(),
        ]),
      ),
      domains: t.Optional(
        t.Union([
          t.Array(t.String(), {
            description: 'A list of the domains on use for the SAML connection',
          }),
          t.Null(),
        ]),
      ),
      idp_entity_id: t.Optional(
        t.Union([t.String({ description: 'The Entity ID as provided by the IdP' }), t.Null()]),
      ),
      idp_sso_url: t.Optional(
        t.Union([t.String({ description: 'The SSO URL as provided by the IdP' }), t.Null()]),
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
        t.Union([
          t.String({
            description:
              'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
          }),
          t.Null(),
        ]),
      ),
      idp_metadata: t.Optional(
        t.Union([
          t.String({
            description:
              'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
          }),
          t.Null(),
        ]),
      ),
      organization_id: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the organization to which users of this SAML Connection will be added',
          }),
          t.Null(),
        ]),
      ),
      attribute_mapping: t.Optional(
        t.Union([
          t.Object(
            {
              user_id: t.Optional(t.String()),
              email_address: t.Optional(t.String()),
              first_name: t.Optional(t.String()),
              last_name: t.Optional(t.String()),
            },
            {
              additionalProperties: false,
              description:
                "Define the attribute name mapping between Identity Provider and Clerk's user properties",
            },
          ),
          t.Null(),
        ]),
      ),
      active: t.Optional(
        t.Union([
          t.Boolean({ description: 'Activate or de-activate the SAML Connection' }),
          t.Null(),
        ]),
      ),
      sync_user_attributes: t.Optional(
        t.Union([
          t.Boolean({
            description: "Controls whether to update the user's attributes in each sign-in",
          }),
          t.Null(),
        ]),
      ),
      allow_subdomains: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Allow users with an email address subdomain to use this connection in order to authenticate',
          }),
          t.Null(),
        ]),
      ),
      allow_idp_initiated: t.Optional(
        t.Union([t.Boolean({ description: 'Enable or deactivate IdP-initiated flows' }), t.Null()]),
      ),
      disable_additional_identifications: t.Optional(
        t.Union([
          t.Boolean({ description: 'Enable or deactivate additional identifications' }),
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
      force_authn: t.Optional(t.Boolean({ description: 'Enable or deactivate ForceAuthn' })),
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
              description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
            },
          ),
          t.Null(),
        ]),
      ),
      consent_verified_domains_deletion: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type SamlConnectionsModel = {
  [k in keyof typeof SamlConnectionsModel]: UnwrapSchema<(typeof SamlConnectionsModel)[k]>
}
