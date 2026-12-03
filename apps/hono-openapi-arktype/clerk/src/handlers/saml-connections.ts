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
  SAMLConnectionsResponse,
  SAMLConnectionResponse,
} from '../components'

export const samlConnectionsHandler = new Hono()
  .get(
    '/saml_connections',
    describeRoute({
      deprecated: true,
      operationId: 'ListSAMLConnections',
      summary: 'Get a list of SAML Connections for an instance',
      description:
        'Returns the list of SAML Connections for an instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe SAML Connections are ordered by descending creation date and the most recent will be returned first.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      tags: ['SAML Connections'],
      responses: {
        '200': SAMLConnectionsResponse,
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
        'query?': 'string',
        'order_by?': 'string',
        'organization_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saml_connections',
    describeRoute({
      deprecated: true,
      operationId: 'CreateSAMLConnection',
      summary: 'Create a SAML Connection',
      description:
        'Create a new SAML Connection.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      tags: ['SAML Connections'],
      responses: {
        '200': SAMLConnectionResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', type('unknown | unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saml_connections/:saml_connection_id',
    describeRoute({
      deprecated: true,
      operationId: 'GetSAMLConnection',
      summary: 'Retrieve a SAML Connection by ID',
      description:
        'Fetches the SAML Connection whose ID matches the provided `saml_connection_id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      tags: ['SAML Connections'],
      responses: {
        '200': SAMLConnectionResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', type({ saml_connection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/saml_connections/:saml_connection_id',
    describeRoute({
      deprecated: true,
      operationId: 'DeleteSAMLConnection',
      summary: 'Delete a SAML Connection',
      description:
        'Deletes the SAML Connection whose ID matches the provided `id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      tags: ['SAML Connections'],
      responses: {
        '200': DeletedObjectResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', type({ saml_connection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/saml_connections/:saml_connection_id',
    describeRoute({
      deprecated: true,
      operationId: 'UpdateSAMLConnection',
      summary: 'Update a SAML Connection',
      description:
        'Updates the SAML Connection whose ID matches the provided `id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      tags: ['SAML Connections'],
      responses: {
        '200': SAMLConnectionResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', type({ saml_connection_id: 'string' })),
    validator(
      'json',
      type({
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
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
