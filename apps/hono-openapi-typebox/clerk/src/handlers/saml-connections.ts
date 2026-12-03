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
  SAMLConnectionsResponse,
  SAMLConnectionResponse,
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
          query: Type.Optional(Type.String()),
          order_by: Type.Optional(Type.String()),
          organization_id: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
    validator('json', toStandardSchemaV1(Type.Union([Type.Any(), Type.Any()]))),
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
    validator('param', toStandardSchemaV1(Type.Object({ saml_connection_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ saml_connection_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ saml_connection_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.Union([
                Type.String({ description: 'The name of the new SAML Connection' }),
                Type.Null(),
              ]),
            ),
            domain: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The domain to use for the new SAML Connection',
                  deprecated: true,
                }),
                Type.Null(),
              ]),
            ),
            domains: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  description: 'A list of the domains on use for the SAML connection',
                }),
                Type.Null(),
              ]),
            ),
            idp_entity_id: Type.Optional(
              Type.Union([
                Type.String({ description: 'The Entity ID as provided by the IdP' }),
                Type.Null(),
              ]),
            ),
            idp_sso_url: Type.Optional(
              Type.Union([
                Type.String({ description: 'The SSO URL as provided by the IdP' }),
                Type.Null(),
              ]),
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
                Type.String({
                  description:
                    'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
                }),
                Type.Null(),
              ]),
            ),
            idp_metadata: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
                }),
                Type.Null(),
              ]),
            ),
            organization_id: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The ID of the organization to which users of this SAML Connection will be added',
                }),
                Type.Null(),
              ]),
            ),
            attribute_mapping: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    user_id: Type.Optional(Type.String()),
                    email_address: Type.Optional(Type.String()),
                    first_name: Type.Optional(Type.String()),
                    last_name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description:
                      "Define the attribute name mapping between Identity Provider and Clerk's user properties",
                  },
                ),
                Type.Null(),
              ]),
            ),
            active: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Activate or de-activate the SAML Connection' }),
                Type.Null(),
              ]),
            ),
            sync_user_attributes: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: "Controls whether to update the user's attributes in each sign-in",
                }),
                Type.Null(),
              ]),
            ),
            allow_subdomains: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Allow users with an email address subdomain to use this connection in order to authenticate',
                }),
                Type.Null(),
              ]),
            ),
            allow_idp_initiated: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Enable or deactivate IdP-initiated flows' }),
                Type.Null(),
              ]),
            ),
            disable_additional_identifications: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Enable or deactivate additional identifications' }),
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
            force_authn: Type.Optional(
              Type.Boolean({ description: 'Enable or deactivate ForceAuthn' }),
            ),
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
                      { description: 'Controls the login_hint sent to the IdP on SSO sign-in' },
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
                    description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
                  },
                ),
                Type.Null(),
              ]),
            ),
            consent_verified_domains_deletion: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
                }),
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
