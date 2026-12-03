import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletedObjectSchema, SAMLConnectionSchema, SAMLConnectionsSchema } from '../components'

const t = initTRPC.create()

export const samlConnectionsRouter = t.router({
  getSamlConnections: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
        'query?': 'string',
        'order_by?': 'string',
        'organization_id?': 'string[]',
      }),
    )
    .output(SAMLConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSamlConnections: t.procedure
    .input(type('unknown | unknown'))
    .output(SAMLConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSamlConnectionsSamlConnectionId: t.procedure
    .input(type({ saml_connection_id: 'string' }))
    .output(SAMLConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSamlConnectionsSamlConnectionId: t.procedure
    .input(type({ saml_connection_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSamlConnectionsSamlConnectionId: t.procedure
    .input(
      type({
        saml_connection_id: 'string',
        'name?': type('string | null').describe('The name of the new SAML Connection'),
        'domain?': type('string | null').describe('The domain to use for the new SAML Connection'),
        'domains?': type('string[] | null').describe(
          'A list of the domains on use for the SAML connection',
        ),
        'idp_entity_id?': type('string | null').describe('The Entity ID as provided by the IdP'),
        'idp_sso_url?': type('string | null').describe('The SSO URL as provided by the IdP'),
        'idp_certificate?': type('string | null').describe(
          "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
        ),
        'idp_certificates?': type('string[]')
          .and(type('1 <= unknown[] <= 5'))
          .describe(
            "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
          ),
        'idp_metadata_url?': type('string | null').describe(
          'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
        ),
        'idp_metadata?': type('string | null').describe(
          'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
        ),
        'organization_id?': type('string | null').describe(
          'The ID of the organization to which users of this SAML Connection will be added',
        ),
        'attribute_mapping?': type(
          type({
            'user_id?': 'string',
            'email_address?': 'string',
            'first_name?': 'string',
            'last_name?': 'string',
            '+': 'reject',
          }),
        )
          .or('null')
          .describe(
            "Define the attribute name mapping between Identity Provider and Clerk's user properties",
          ),
        'active?': type('boolean | null').describe('Activate or de-activate the SAML Connection'),
        'sync_user_attributes?': type('boolean | null').describe(
          "Controls whether to update the user's attributes in each sign-in",
        ),
        'allow_subdomains?': type('boolean | null').describe(
          'Allow users with an email address subdomain to use this connection in order to authenticate',
        ),
        'allow_idp_initiated?': type('boolean | null').describe(
          'Enable or deactivate IdP-initiated flows',
        ),
        'disable_additional_identifications?': type('boolean | null').describe(
          'Enable or deactivate additional identifications',
        ),
        'allow_organization_account_linking?': type('boolean | null').describe(
          'Whether this connection supports account linking via organization membership',
        ),
        'force_authn?': type('boolean').describe('Enable or deactivate ForceAuthn'),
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
        'consent_verified_domains_deletion?': type('boolean | null').describe(
          'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
        ),
      }),
    )
    .output(SAMLConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
