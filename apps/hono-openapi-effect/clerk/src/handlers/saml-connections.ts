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
          query: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
          organization_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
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
    validator('json', Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown]))),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ saml_connection_id: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ saml_connection_id: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ saml_connection_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The name of the new SAML Connection',
              }),
            ),
            domain: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The domain to use for the new SAML Connection',
                jsonSchemaDeprecated: true,
              }),
            ),
            domains: Schema.optionalKey(
              Schema.NullOr(Schema.Array(Schema.String)).annotate({
                description: 'A list of the domains on use for the SAML connection',
              }),
            ),
            idp_entity_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The Entity ID as provided by the IdP',
              }),
            ),
            idp_sso_url: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The SSO URL as provided by the IdP',
              }),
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
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
              }),
            ),
            idp_metadata: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
              }),
            ),
            organization_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The ID of the organization to which users of this SAML Connection will be added',
              }),
            ),
            attribute_mapping: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    user_id: Schema.optionalKey(Schema.String),
                    email_address: Schema.optionalKey(Schema.String),
                    first_name: Schema.optionalKey(Schema.String),
                    last_name: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['user_id', 'email_address', 'first_name', 'last_name'].includes(key),
                    ),
                  ),
                ),
              ).annotate({
                description:
                  "Define the attribute name mapping between Identity Provider and Clerk's user properties",
              }),
            ),
            active: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Activate or de-activate the SAML Connection',
              }),
            ),
            sync_user_attributes: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: "Controls whether to update the user's attributes in each sign-in",
              }),
            ),
            allow_subdomains: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Allow users with an email address subdomain to use this connection in order to authenticate',
              }),
            ),
            allow_idp_initiated: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Enable or deactivate IdP-initiated flows',
              }),
            ),
            disable_additional_identifications: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Enable or deactivate additional identifications',
              }),
            ),
            allow_organization_account_linking: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Whether this connection supports account linking via organization membership',
              }),
            ),
            force_authn: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Enable or deactivate ForceAuthn' }),
            ),
            login_hint: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    mode: Schema.Literals(['email_address', 'custom_attribute', 'off']).annotate({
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
                description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
              }),
            ),
            consent_verified_domains_deletion: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'domain',
                'domains',
                'idp_entity_id',
                'idp_sso_url',
                'idp_certificate',
                'idp_certificates',
                'idp_metadata_url',
                'idp_metadata',
                'organization_id',
                'attribute_mapping',
                'active',
                'sync_user_attributes',
                'allow_subdomains',
                'allow_idp_initiated',
                'disable_additional_identifications',
                'allow_organization_account_linking',
                'force_authn',
                'login_hint',
                'consent_verified_domains_deletion',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
