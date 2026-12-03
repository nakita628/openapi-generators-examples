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
        query: v.optional(v.string()),
        order_by: v.optional(v.string()),
        organization_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
    validator('json', v.union([v.any(), v.any()])),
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
    validator('param', v.object({ saml_connection_id: v.string() })),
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
    validator('param', v.object({ saml_connection_id: v.string() })),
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
    validator('param', v.object({ saml_connection_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          name: v.pipe(
            v.nullable(v.string()),
            v.description('The name of the new SAML Connection'),
          ),
          domain: v.pipe(
            v.nullable(v.string()),
            v.description('The domain to use for the new SAML Connection'),
            v.metadata({ deprecated: true }),
          ),
          domains: v.pipe(
            v.nullable(v.array(v.string())),
            v.description('A list of the domains on use for the SAML connection'),
          ),
          idp_entity_id: v.pipe(
            v.nullable(v.string()),
            v.description('The Entity ID as provided by the IdP'),
          ),
          idp_sso_url: v.pipe(
            v.nullable(v.string()),
            v.description('The SSO URL as provided by the IdP'),
          ),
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
            v.description(
              'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
            ),
          ),
          idp_metadata: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
            ),
          ),
          organization_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the organization to which users of this SAML Connection will be added',
            ),
          ),
          attribute_mapping: v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  user_id: v.string(),
                  email_address: v.string(),
                  first_name: v.string(),
                  last_name: v.string(),
                }),
              ),
            ),
            v.description(
              "Define the attribute name mapping between Identity Provider and Clerk's user properties",
            ),
          ),
          active: v.pipe(
            v.nullable(v.boolean()),
            v.description('Activate or de-activate the SAML Connection'),
          ),
          sync_user_attributes: v.pipe(
            v.nullable(v.boolean()),
            v.description("Controls whether to update the user's attributes in each sign-in"),
          ),
          allow_subdomains: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Allow users with an email address subdomain to use this connection in order to authenticate',
            ),
          ),
          allow_idp_initiated: v.pipe(
            v.nullable(v.boolean()),
            v.description('Enable or deactivate IdP-initiated flows'),
          ),
          disable_additional_identifications: v.pipe(
            v.nullable(v.boolean()),
            v.description('Enable or deactivate additional identifications'),
          ),
          allow_organization_account_linking: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this connection supports account linking via organization membership',
            ),
          ),
          force_authn: v.pipe(v.boolean(), v.description('Enable or deactivate ForceAuthn')),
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
            v.description('Configuration for the login_hint sent to the IdP on SSO sign-in'),
          ),
          consent_verified_domains_deletion: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
