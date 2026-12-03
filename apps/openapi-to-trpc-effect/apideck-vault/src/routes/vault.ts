import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AuthTypeSchema,
  ConnectionStateSchema,
  ConsumerMetadataSchema,
  ConsumerRequestCountsInDateRangeResponseSchema,
  ConsumerSchema,
  CreateConnectionResponseSchema,
  CreateConsumerResponseSchema,
  CreateSessionResponseSchema,
  DeleteConsumerResponseSchema,
  FormFieldOptionSchema,
  FormFieldSchema,
  GetConnectionResponseSchema,
  GetConnectionsResponseSchema,
  GetConsumerResponseSchema,
  GetConsumersResponseSchema,
  GetLogsResponseSchema,
  IntegrationStateSchema,
  LogsFilterSchema,
  OAuthGrantTypeSchema,
  SessionSchema,
  UpdateConnectionResponseSchema,
  UpdateConsumerResponseSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const vaultRouter = t.router({
  getVaultAuthorizeServiceIdApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          application_id: Schema.String,
          state: Schema.String,
          redirect_uri: Schema.String,
          scope: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultCallback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(Schema.String),
          configured: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConnectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConnectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          unified_api: Schema.String,
          auth_type: Schema.optionalKey(AuthTypeSchema),
          authorize_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
              jsonSchemaExamples: [
                'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
          configurable_resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['opportunities', 'companies', 'contacts', 'leads']],
              readOnly: true,
            }),
          ),
          configuration: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                defaults: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['ProductInterest'] }),
                      ),
                      options: Schema.optionalKey(Schema.Array(FormFieldOptionSchema)),
                      target: Schema.optionalKey(
                        Schema.Literals(['custom_fields', 'resource']).annotate({
                          jsonSchemaExamples: ['custom_fields'],
                          readOnly: true,
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.annotate({ jsonSchemaExamples: ['GC5000 series'] }),
                          Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [10],
                          }),
                          Schema.Number.annotate({ jsonSchemaExamples: [10.5] }),
                          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                          Schema.Array(
                            Schema.Union([
                              Schema.String.annotate({ jsonSchemaExamples: ['GC6000 series'] }),
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [10],
                              }),
                              Schema.Number.annotate({ jsonSchemaExamples: [10.5] }),
                            ]),
                          ),
                        ]),
                      ),
                    }),
                  ),
                ),
                resource: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['leads'] }),
                ),
              }),
            ),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [1615563533390], readOnly: true }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
              jsonSchemaExamples: [true],
            }),
          ),
          form_fields: Schema.optionalKey(
            Schema.Array(FormFieldSchema).annotate({
              description: 'The settings that are wanted to create a connection.',
              jsonSchemaExamples: [
                [
                  {
                    custom_field: false,
                    disabled: false,
                    id: 'instance_url',
                    label: 'Instance url',
                    mask: false,
                    placeholder: '',
                    required: true,
                    sensitive: false,
                    type: 'text',
                    value: 'https://eu28.salesforce.com',
                  },
                  {
                    custom_field: false,
                    disabled: false,
                    id: 'api_key',
                    label: 'API Key',
                    mask: false,
                    placeholder: '',
                    required: true,
                    sensitive: true,
                    type: 'text',
                    value: '123455677',
                  },
                ],
              ],
              readOnly: true,
            }),
          ),
          has_guide: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
              jsonSchemaExamples: [true],
              readOnly: true,
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A visual icon of the connection, that will be shown in the Vault',
              jsonSchemaExamples: [
                'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
              ],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the connection.',
              jsonSchemaExamples: ['crm+salesforce'],
              readOnly: true,
            }),
          ),
          integration_state: Schema.optionalKey(IntegrationStateSchema),
          logo: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The logo of the connection, that will be shown in the Vault',
              jsonSchemaExamples: [
                'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
              ],
              readOnly: true,
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: 'Attach your own consumer specific metadata',
              jsonSchemaExamples: [
                {
                  account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                  plan: 'enterprise',
                },
              ],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the connection',
              jsonSchemaExamples: ['Salesforce'],
              readOnly: true,
            }),
          ),
          oauth_grant_type: Schema.optionalKey(OAuthGrantTypeSchema),
          resource_schema_support: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['leads']],
              readOnly: true,
            }),
          ),
          resource_settings_support: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['leads']],
              readOnly: true,
            }),
          ),
          revoke_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
              jsonSchemaExamples: [
                'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
          settings: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Connection settings. Values will persist to `form_fields` with corresponding id',
              jsonSchemaExamples: [
                { api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' },
              ],
            }),
          ),
          settings_required_for_authorization: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of settings that are required to be configured on integration before authorization can occur',
              jsonSchemaExamples: [['client_id', 'client_secret']],
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(ConnectionStateSchema),
          status: Schema.optionalKey(
            Schema.Literals(['live', 'upcoming', 'requested']).annotate({
              description: 'Status of the connection.',
              readOnly: true,
            }),
          ),
          subscriptions: Schema.optionalKey(
            Schema.Array(WebhookSubscriptionSchema).annotate({ readOnly: true }),
          ),
          tag_line: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
              ],
              readOnly: true,
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              jsonSchemaExamples: [1616662325753],
              readOnly: true,
            }),
          ),
          validation_support: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          website: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The website URL of the connection',
              jsonSchemaExamples: ['https://www.salesforce.com'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          unified_api: Schema.String,
          auth_type: Schema.optionalKey(AuthTypeSchema),
          authorize_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
              jsonSchemaExamples: [
                'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
          configurable_resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['opportunities', 'companies', 'contacts', 'leads']],
              readOnly: true,
            }),
          ),
          configuration: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                defaults: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['ProductInterest'] }),
                      ),
                      options: Schema.optionalKey(Schema.Array(FormFieldOptionSchema)),
                      target: Schema.optionalKey(
                        Schema.Literals(['custom_fields', 'resource']).annotate({
                          jsonSchemaExamples: ['custom_fields'],
                          readOnly: true,
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.annotate({ jsonSchemaExamples: ['GC5000 series'] }),
                          Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [10],
                          }),
                          Schema.Number.annotate({ jsonSchemaExamples: [10.5] }),
                          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                          Schema.Array(
                            Schema.Union([
                              Schema.String.annotate({ jsonSchemaExamples: ['GC6000 series'] }),
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [10],
                              }),
                              Schema.Number.annotate({ jsonSchemaExamples: [10.5] }),
                            ]),
                          ),
                        ]),
                      ),
                    }),
                  ),
                ),
                resource: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['leads'] }),
                ),
              }),
            ),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [1615563533390], readOnly: true }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
              jsonSchemaExamples: [true],
            }),
          ),
          form_fields: Schema.optionalKey(
            Schema.Array(FormFieldSchema).annotate({
              description: 'The settings that are wanted to create a connection.',
              jsonSchemaExamples: [
                [
                  {
                    custom_field: false,
                    disabled: false,
                    id: 'instance_url',
                    label: 'Instance url',
                    mask: false,
                    placeholder: '',
                    required: true,
                    sensitive: false,
                    type: 'text',
                    value: 'https://eu28.salesforce.com',
                  },
                  {
                    custom_field: false,
                    disabled: false,
                    id: 'api_key',
                    label: 'API Key',
                    mask: false,
                    placeholder: '',
                    required: true,
                    sensitive: true,
                    type: 'text',
                    value: '123455677',
                  },
                ],
              ],
              readOnly: true,
            }),
          ),
          has_guide: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
              jsonSchemaExamples: [true],
              readOnly: true,
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A visual icon of the connection, that will be shown in the Vault',
              jsonSchemaExamples: [
                'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
              ],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the connection.',
              jsonSchemaExamples: ['crm+salesforce'],
              readOnly: true,
            }),
          ),
          integration_state: Schema.optionalKey(IntegrationStateSchema),
          logo: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The logo of the connection, that will be shown in the Vault',
              jsonSchemaExamples: [
                'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
              ],
              readOnly: true,
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: 'Attach your own consumer specific metadata',
              jsonSchemaExamples: [
                {
                  account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                  plan: 'enterprise',
                },
              ],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the connection',
              jsonSchemaExamples: ['Salesforce'],
              readOnly: true,
            }),
          ),
          oauth_grant_type: Schema.optionalKey(OAuthGrantTypeSchema),
          resource_schema_support: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['leads']],
              readOnly: true,
            }),
          ),
          resource_settings_support: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['leads']],
              readOnly: true,
            }),
          ),
          revoke_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
              jsonSchemaExamples: [
                'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
          settings: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Connection settings. Values will persist to `form_fields` with corresponding id',
              jsonSchemaExamples: [
                { api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' },
              ],
            }),
          ),
          settings_required_for_authorization: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of settings that are required to be configured on integration before authorization can occur',
              jsonSchemaExamples: [['client_id', 'client_secret']],
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(ConnectionStateSchema),
          status: Schema.optionalKey(
            Schema.Literals(['live', 'upcoming', 'requested']).annotate({
              description: 'Status of the connection.',
              readOnly: true,
            }),
          ),
          subscriptions: Schema.optionalKey(
            Schema.Array(WebhookSubscriptionSchema).annotate({ readOnly: true }),
          ),
          tag_line: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
              ],
              readOnly: true,
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              jsonSchemaExamples: [1616662325753],
              readOnly: true,
            }),
          ),
          validation_support: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          website: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The website URL of the connection',
              jsonSchemaExamples: ['https://www.salesforce.com'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceIdImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          unified_api: Schema.String,
          credentials: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                access_token: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Access token',
                    jsonSchemaExamples: ['1234567890abcdefghijklmnopqrstuvwxyz'],
                  }),
                ),
                expires_in: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'The number of seconds until the token expires. If omitted the token will be queued for refresh.',
                    jsonSchemaExamples: [3600],
                  }),
                ),
                issued_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'The datetime at which the token was issued. If omitted the token will be queued for refresh.',
                    jsonSchemaExamples: ['2020-01-01T00:00:00Z'],
                  }),
                ),
                refresh_token: Schema.String.annotate({
                  description: 'The refresh token can be used to obtain a new access token.',
                  jsonSchemaExamples: ['1234567890abcdefghijklmnopqrstuvwxyz'],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['access_token', 'expires_in', 'issued_at', 'refresh_token'].includes(key),
                  ),
                ),
              )
              .annotate({
                jsonSchemaExamples: [
                  {
                    access_token:
                      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
                    refresh_token:
                      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.cThIIoDvwdueQB468K5xDc5633seEFoqwxjF_xSJyQQ',
                  },
                ],
              }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: 'Attach your own consumer specific metadata',
              jsonSchemaExamples: [
                {
                  account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                  plan: 'enterprise',
                },
              ],
            }),
          ),
          settings: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Connection settings. Values will persist to `form_fields` with corresponding id',
              jsonSchemaExamples: [{ instance_url: 'https://eu28.salesforce.com' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConnectionsUnifiedApiServiceIdResourceConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unified_api: Schema.String,
          service_id: Schema.String,
          resource: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConnectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConnectionsUnifiedApiServiceIdResourceConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          unified_api: Schema.String,
          resource: Schema.String,
          auth_type: Schema.optionalKey(AuthTypeSchema),
          authorize_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
              jsonSchemaExamples: [
                'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
          configurable_resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['opportunities', 'companies', 'contacts', 'leads']],
              readOnly: true,
            }),
          ),
          configuration: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                defaults: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['ProductInterest'] }),
                      ),
                      options: Schema.optionalKey(Schema.Array(FormFieldOptionSchema)),
                      target: Schema.optionalKey(
                        Schema.Literals(['custom_fields', 'resource']).annotate({
                          jsonSchemaExamples: ['custom_fields'],
                          readOnly: true,
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.annotate({ jsonSchemaExamples: ['GC5000 series'] }),
                          Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [10],
                          }),
                          Schema.Number.annotate({ jsonSchemaExamples: [10.5] }),
                          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                          Schema.Array(
                            Schema.Union([
                              Schema.String.annotate({ jsonSchemaExamples: ['GC6000 series'] }),
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [10],
                              }),
                              Schema.Number.annotate({ jsonSchemaExamples: [10.5] }),
                            ]),
                          ),
                        ]),
                      ),
                    }),
                  ),
                ),
                resource: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['leads'] }),
                ),
              }),
            ),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [1615563533390], readOnly: true }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
              jsonSchemaExamples: [true],
            }),
          ),
          form_fields: Schema.optionalKey(
            Schema.Array(FormFieldSchema).annotate({
              description: 'The settings that are wanted to create a connection.',
              jsonSchemaExamples: [
                [
                  {
                    custom_field: false,
                    disabled: false,
                    id: 'instance_url',
                    label: 'Instance url',
                    mask: false,
                    placeholder: '',
                    required: true,
                    sensitive: false,
                    type: 'text',
                    value: 'https://eu28.salesforce.com',
                  },
                  {
                    custom_field: false,
                    disabled: false,
                    id: 'api_key',
                    label: 'API Key',
                    mask: false,
                    placeholder: '',
                    required: true,
                    sensitive: true,
                    type: 'text',
                    value: '123455677',
                  },
                ],
              ],
              readOnly: true,
            }),
          ),
          has_guide: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
              jsonSchemaExamples: [true],
              readOnly: true,
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A visual icon of the connection, that will be shown in the Vault',
              jsonSchemaExamples: [
                'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
              ],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the connection.',
              jsonSchemaExamples: ['crm+salesforce'],
              readOnly: true,
            }),
          ),
          integration_state: Schema.optionalKey(IntegrationStateSchema),
          logo: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The logo of the connection, that will be shown in the Vault',
              jsonSchemaExamples: [
                'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
              ],
              readOnly: true,
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: 'Attach your own consumer specific metadata',
              jsonSchemaExamples: [
                {
                  account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                  plan: 'enterprise',
                },
              ],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the connection',
              jsonSchemaExamples: ['Salesforce'],
              readOnly: true,
            }),
          ),
          oauth_grant_type: Schema.optionalKey(OAuthGrantTypeSchema),
          resource_schema_support: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['leads']],
              readOnly: true,
            }),
          ),
          resource_settings_support: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['leads']],
              readOnly: true,
            }),
          ),
          revoke_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
              jsonSchemaExamples: [
                'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
          settings: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Connection settings. Values will persist to `form_fields` with corresponding id',
              jsonSchemaExamples: [
                { api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' },
              ],
            }),
          ),
          settings_required_for_authorization: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of settings that are required to be configured on integration before authorization can occur',
              jsonSchemaExamples: [['client_id', 'client_secret']],
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(ConnectionStateSchema),
          status: Schema.optionalKey(
            Schema.Literals(['live', 'upcoming', 'requested']).annotate({
              description: 'Status of the connection.',
              readOnly: true,
            }),
          ),
          subscriptions: Schema.optionalKey(
            Schema.Array(WebhookSubscriptionSchema).annotate({ readOnly: true }),
          ),
          tag_line: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
              ],
              readOnly: true,
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              jsonSchemaExamples: [1616662325753],
              readOnly: true,
            }),
          ),
          validation_support: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          website: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The website URL of the connection',
              jsonSchemaExamples: ['https://www.salesforce.com'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConsumers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConsumersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConsumers: t.procedure
    .input(Schema.toStandardSchemaV1(ConsumerSchema))
    .output(Schema.toStandardSchemaV1(CreateConsumerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConsumersConsumerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ consumer_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetConsumerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultConsumersConsumerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ consumer_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteConsumerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConsumersConsumerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consumer_id: Schema.String,
          metadata: Schema.optionalKey(ConsumerMetadataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateConsumerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConsumersConsumerIdStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consumer_id: Schema.String,
          start_datetime: Schema.String,
          end_datetime: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsumerRequestCountsInDateRangeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(LogsFilterSchema),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultRevokeServiceIdApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          application_id: Schema.String,
          state: Schema.String,
          redirect_uri: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultSessions: t.procedure
    .input(Schema.toStandardSchemaV1(SessionSchema))
    .output(Schema.toStandardSchemaV1(CreateSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
