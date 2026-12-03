import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        query: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        organization_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator('json', z.union([z.any(), z.any()])),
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
    validator('param', z.object({ saml_connection_id: z.string() })),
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
    validator('param', z.object({ saml_connection_id: z.string() })),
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
    validator('param', z.object({ saml_connection_id: z.string() })),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the new SAML Connection' })
          .exactOptional(),
        domain: z
          .string()
          .nullable()
          .meta({ description: 'The domain to use for the new SAML Connection', deprecated: true })
          .exactOptional(),
        domains: z
          .array(z.string())
          .nullable()
          .meta({ description: 'A list of the domains on use for the SAML connection' })
          .exactOptional(),
        idp_entity_id: z
          .string()
          .nullable()
          .meta({ description: 'The Entity ID as provided by the IdP' })
          .exactOptional(),
        idp_sso_url: z
          .string()
          .nullable()
          .meta({ description: 'The SSO URL as provided by the IdP' })
          .exactOptional(),
        idp_certificate: z
          .string()
          .nullable()
          .meta({
            description:
              "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
            deprecated: true,
          })
          .exactOptional(),
        idp_certificates: z
          .array(z.string())
          .min(1)
          .max(5)
          .meta({
            description:
              "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
          })
          .exactOptional(),
        idp_metadata_url: z
          .string()
          .nullable()
          .meta({
            description:
              'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
          })
          .exactOptional(),
        idp_metadata: z
          .string()
          .nullable()
          .meta({
            description:
              'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
          })
          .exactOptional(),
        organization_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the organization to which users of this SAML Connection will be added',
          })
          .exactOptional(),
        attribute_mapping: z
          .strictObject({
            user_id: z.string().exactOptional(),
            email_address: z.string().exactOptional(),
            first_name: z.string().exactOptional(),
            last_name: z.string().exactOptional(),
          })
          .nullable()
          .meta({
            description:
              "Define the attribute name mapping between Identity Provider and Clerk's user properties",
          })
          .exactOptional(),
        active: z
          .boolean()
          .nullable()
          .meta({ description: 'Activate or de-activate the SAML Connection' })
          .exactOptional(),
        sync_user_attributes: z
          .boolean()
          .nullable()
          .meta({ description: "Controls whether to update the user's attributes in each sign-in" })
          .exactOptional(),
        allow_subdomains: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Allow users with an email address subdomain to use this connection in order to authenticate',
          })
          .exactOptional(),
        allow_idp_initiated: z
          .boolean()
          .nullable()
          .meta({ description: 'Enable or deactivate IdP-initiated flows' })
          .exactOptional(),
        disable_additional_identifications: z
          .boolean()
          .nullable()
          .meta({ description: 'Enable or deactivate additional identifications' })
          .exactOptional(),
        allow_organization_account_linking: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether this connection supports account linking via organization membership',
          })
          .exactOptional(),
        force_authn: z
          .boolean()
          .meta({ description: 'Enable or deactivate ForceAuthn' })
          .exactOptional(),
        login_hint: z
          .strictObject({
            mode: z
              .enum(['email_address', 'custom_attribute', 'off'])
              .meta({ description: 'Controls the login_hint sent to the IdP on SSO sign-in' }),
            source: z
              .string()
              .meta({
                description:
                  'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Configuration for the login_hint sent to the IdP on SSO sign-in' })
          .exactOptional(),
        consent_verified_domains_deletion: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
