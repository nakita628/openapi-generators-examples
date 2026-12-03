import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        service_id: 'string',
        application_id: 'string',
        state: 'string',
        redirect_uri: 'string',
        'scope?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultCallback: t.procedure.input(type({ state: 'string', code: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVaultConnections: t.procedure
    .input(type({ 'api?': 'string', 'configured?': 'boolean' }))
    .output(GetConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(type({ service_id: 'string', unified_api: 'string' }))
    .output(GetConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(
      type({
        service_id: 'string',
        unified_api: 'string',
        'auth_type?': AuthTypeSchema,
        'authorize_url?': type('string | null').describe(
          "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
        ),
        'configurable_resources?': 'string[]',
        'configuration?': type(
          type({
            'defaults?': type(
              type({
                'id?': 'string',
                'options?': type(FormFieldOptionSchema).array(),
                'target?': "'custom_fields' | 'resource'",
                'value?': type(
                  type(type(type('string').or('number.integer')).or('number')).or('boolean'),
                ).or(type('string | number.integer | number').array()),
              }),
            ).array(),
            'resource?': 'string',
          }),
        ).array(),
        'created_at?': 'number',
        'enabled?': type('boolean').describe(
          'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
        ),
        'form_fields?': type(FormFieldSchema)
          .array()
          .describe('The settings that are wanted to create a connection.'),
        'has_guide?': type('boolean').describe(
          'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
        ),
        'icon?': type('string').describe(
          'A visual icon of the connection, that will be shown in the Vault',
        ),
        'id?': type('string').describe('The unique identifier of the connection.'),
        'integration_state?': IntegrationStateSchema,
        'logo?': type('string').describe(
          'The logo of the connection, that will be shown in the Vault',
        ),
        'metadata?': type(type({ '+': 'delete' }))
          .or('null')
          .describe('Attach your own consumer specific metadata'),
        'name?': type('string').describe('The name of the connection'),
        'oauth_grant_type?': OAuthGrantTypeSchema,
        'resource_schema_support?': 'string[]',
        'resource_settings_support?': 'string[]',
        'revoke_url?': type('string | null').describe(
          "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
        ),
        'settings?': type(type({ '+': 'delete' }))
          .or('null')
          .describe(
            'Connection settings. Values will persist to `form_fields` with corresponding id',
          ),
        'settings_required_for_authorization?': type('string[]').describe(
          'List of settings that are required to be configured on integration before authorization can occur',
        ),
        'state?': ConnectionStateSchema,
        'status?': type("'live' | 'upcoming' | 'requested'").describe('Status of the connection.'),
        'subscriptions?': type(WebhookSubscriptionSchema).array(),
        'tag_line?': 'string',
        'updated_at?': 'number | null',
        'validation_support?': 'boolean',
        'website?': type('string').describe('The website URL of the connection'),
      }),
    )
    .output(CreateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(type({ service_id: 'string', unified_api: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(
      type({
        service_id: 'string',
        unified_api: 'string',
        'auth_type?': AuthTypeSchema,
        'authorize_url?': type('string | null').describe(
          "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
        ),
        'configurable_resources?': 'string[]',
        'configuration?': type(
          type({
            'defaults?': type(
              type({
                'id?': 'string',
                'options?': type(FormFieldOptionSchema).array(),
                'target?': "'custom_fields' | 'resource'",
                'value?': type(
                  type(type(type('string').or('number.integer')).or('number')).or('boolean'),
                ).or(type('string | number.integer | number').array()),
              }),
            ).array(),
            'resource?': 'string',
          }),
        ).array(),
        'created_at?': 'number',
        'enabled?': type('boolean').describe(
          'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
        ),
        'form_fields?': type(FormFieldSchema)
          .array()
          .describe('The settings that are wanted to create a connection.'),
        'has_guide?': type('boolean').describe(
          'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
        ),
        'icon?': type('string').describe(
          'A visual icon of the connection, that will be shown in the Vault',
        ),
        'id?': type('string').describe('The unique identifier of the connection.'),
        'integration_state?': IntegrationStateSchema,
        'logo?': type('string').describe(
          'The logo of the connection, that will be shown in the Vault',
        ),
        'metadata?': type(type({ '+': 'delete' }))
          .or('null')
          .describe('Attach your own consumer specific metadata'),
        'name?': type('string').describe('The name of the connection'),
        'oauth_grant_type?': OAuthGrantTypeSchema,
        'resource_schema_support?': 'string[]',
        'resource_settings_support?': 'string[]',
        'revoke_url?': type('string | null').describe(
          "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
        ),
        'settings?': type(type({ '+': 'delete' }))
          .or('null')
          .describe(
            'Connection settings. Values will persist to `form_fields` with corresponding id',
          ),
        'settings_required_for_authorization?': type('string[]').describe(
          'List of settings that are required to be configured on integration before authorization can occur',
        ),
        'state?': ConnectionStateSchema,
        'status?': type("'live' | 'upcoming' | 'requested'").describe('Status of the connection.'),
        'subscriptions?': type(WebhookSubscriptionSchema).array(),
        'tag_line?': 'string',
        'updated_at?': 'number | null',
        'validation_support?': 'boolean',
        'website?': type('string').describe('The website URL of the connection'),
      }),
    )
    .output(UpdateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceIdImport: t.procedure
    .input(
      type({
        service_id: 'string',
        unified_api: 'string',
        'credentials?': type({
          'access_token?': type('string').describe('Access token'),
          'expires_in?': type('number.integer | null').describe(
            'The number of seconds until the token expires. If omitted the token will be queued for refresh.',
          ),
          'issued_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'The datetime at which the token was issued. If omitted the token will be queued for refresh.',
            ),
          refresh_token: type('string').describe(
            'The refresh token can be used to obtain a new access token.',
          ),
          '+': 'reject',
        }),
        'metadata?': type(type({ '+': 'delete' }))
          .or('null')
          .describe('Attach your own consumer specific metadata'),
        'settings?': type(type({}))
          .or('null')
          .describe(
            'Connection settings. Values will persist to `form_fields` with corresponding id',
          ),
      }),
    )
    .output(CreateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceIdToken: t.procedure
    .input(type({ service_id: 'string', unified_api: 'string' }))
    .output(GetConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConnectionsUnifiedApiServiceIdResourceConfig: t.procedure
    .input(type({ unified_api: 'string', service_id: 'string', resource: 'string' }))
    .output(GetConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConnectionsUnifiedApiServiceIdResourceConfig: t.procedure
    .input(
      type({
        service_id: 'string',
        unified_api: 'string',
        resource: 'string',
        'auth_type?': AuthTypeSchema,
        'authorize_url?': type('string | null').describe(
          "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
        ),
        'configurable_resources?': 'string[]',
        'configuration?': type(
          type({
            'defaults?': type(
              type({
                'id?': 'string',
                'options?': type(FormFieldOptionSchema).array(),
                'target?': "'custom_fields' | 'resource'",
                'value?': type(
                  type(type(type('string').or('number.integer')).or('number')).or('boolean'),
                ).or(type('string | number.integer | number').array()),
              }),
            ).array(),
            'resource?': 'string',
          }),
        ).array(),
        'created_at?': 'number',
        'enabled?': type('boolean').describe(
          'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
        ),
        'form_fields?': type(FormFieldSchema)
          .array()
          .describe('The settings that are wanted to create a connection.'),
        'has_guide?': type('boolean').describe(
          'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
        ),
        'icon?': type('string').describe(
          'A visual icon of the connection, that will be shown in the Vault',
        ),
        'id?': type('string').describe('The unique identifier of the connection.'),
        'integration_state?': IntegrationStateSchema,
        'logo?': type('string').describe(
          'The logo of the connection, that will be shown in the Vault',
        ),
        'metadata?': type(type({ '+': 'delete' }))
          .or('null')
          .describe('Attach your own consumer specific metadata'),
        'name?': type('string').describe('The name of the connection'),
        'oauth_grant_type?': OAuthGrantTypeSchema,
        'resource_schema_support?': 'string[]',
        'resource_settings_support?': 'string[]',
        'revoke_url?': type('string | null').describe(
          "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
        ),
        'settings?': type(type({ '+': 'delete' }))
          .or('null')
          .describe(
            'Connection settings. Values will persist to `form_fields` with corresponding id',
          ),
        'settings_required_for_authorization?': type('string[]').describe(
          'List of settings that are required to be configured on integration before authorization can occur',
        ),
        'state?': ConnectionStateSchema,
        'status?': type("'live' | 'upcoming' | 'requested'").describe('Status of the connection.'),
        'subscriptions?': type(WebhookSubscriptionSchema).array(),
        'tag_line?': 'string',
        'updated_at?': 'number | null',
        'validation_support?': 'boolean',
        'website?': type('string').describe('The website URL of the connection'),
      }),
    )
    .output(UpdateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConsumers: t.procedure
    .input(
      type({ 'cursor?': 'string | null', 'limit?': 'number.integer >= 1 & number.integer <= 200' }),
    )
    .output(GetConsumersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConsumers: t.procedure
    .input(ConsumerSchema)
    .output(CreateConsumerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConsumersConsumerId: t.procedure
    .input(type({ consumer_id: 'string' }))
    .output(GetConsumerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultConsumersConsumerId: t.procedure
    .input(type({ consumer_id: 'string' }))
    .output(DeleteConsumerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConsumersConsumerId: t.procedure
    .input(type({ consumer_id: 'string', 'metadata?': ConsumerMetadataSchema }))
    .output(UpdateConsumerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConsumersConsumerIdStats: t.procedure
    .input(type({ consumer_id: 'string', start_datetime: 'string', end_datetime: 'string' }))
    .output(ConsumerRequestCountsInDateRangeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultLogs: t.procedure
    .input(
      type({
        'filter?': LogsFilterSchema,
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(GetLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultRevokeServiceIdApplicationId: t.procedure
    .input(
      type({
        service_id: 'string',
        application_id: 'string',
        state: 'string',
        redirect_uri: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultSessions: t.procedure
    .input(SessionSchema)
    .output(CreateSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
