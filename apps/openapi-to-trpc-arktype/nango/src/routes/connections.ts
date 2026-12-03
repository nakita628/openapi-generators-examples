import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeyCredentialsSchema,
  BasicApiCredentialsSchema,
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  ConnectionFullSchema,
  EndUserSchema,
  OAuth1CredentialsSchema,
  OAuth2ClientCredentialsSchema,
  OAuth2CredentialsSchema,
  TagsSchema,
  TbaCredentialsSchema,
  UnauthCredentialsWithTypeSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      type({
        'connectionId?': 'string',
        'search?': 'string',
        'endUserId?': 'string',
        'endUserOrganizationId?': 'string',
        'tags?': TagsSchema,
        'limit?': 'number.integer',
        'page?': 'number.integer',
      }),
    )
    .output(
      type({
        connections: type(
          type({
            id: type('number.integer').describe('The internal Nango ID used for the connection.'),
            connection_id: type('string').describe(
              'The connection ID used to create the connection.',
            ),
            provider: type('string').describe('The Nango API Configuration.'),
            provider_config_key: type('string').describe(
              'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
            ),
            created: type('string').describe('Connection creation date.'),
            metadata: type(type({}))
              .or('null')
              .describe('Custom metadata attached to the connection'),
            tags: TagsSchema,
            errors: type(ConnectionErrorSchema)
              .array()
              .describe(
                'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
              ),
            'end_user?': type(ConnectionEndUserSchema).or('null'),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(
      type({
        provider_config_key: type('string').describe(
          'The integration ID that you created on Nango.',
        ),
        'metadata?': type({}).describe(
          '(OAuth, required for some APIs) Metadata to be attached to the connection.',
        ),
        'connection_id?': type('string').describe(
          'The connection ID used to create the connection.',
        ),
        'connection_config?': type({}).describe(
          '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
        ),
        credentials: type(
          type(
            type(
              type(
                type(
                  type(type(OAuth1CredentialsSchema).or(OAuth2CredentialsSchema)).or(
                    BasicApiCredentialsSchema,
                  ),
                ).or(ApiKeyCredentialsSchema),
              ).or(OAuth2ClientCredentialsSchema),
            ).or(UnauthCredentialsWithTypeSchema),
          ).or(TbaCredentialsSchema),
        )
          .or(type({ type: "'APP'", app_id: 'string', installation_id: 'string', '+': 'reject' }))
          .describe('The credentials to be attached to the connection.'),
        'tags?': TagsSchema,
        'end_user?': EndUserSchema.describe('Deprecated, use tags instead'),
      }),
    )
    .output(ConnectionFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionId: t.procedure
    .input(
      type({
        connectionId: 'string',
        provider_config_key: 'string',
        'force_refresh?': 'boolean',
        'refresh_token?': 'boolean',
        'refresh_github_app_jwt_token?': 'boolean',
      }),
    )
    .output(ConnectionFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(type({ connectionId: 'string', provider_config_key: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsConnectionId: t.procedure
    .input(
      type({
        connectionId: 'string',
        provider_config_key: 'string',
        'tags?': TagsSchema,
        'webhook_url_override?': type('string').describe(
          "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
        ),
        'end_user?': EndUserSchema.describe('Deprecated, use tags instead'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsMetadata: t.procedure
    .input(
      type({
        connection_id: type(
          type('string').describe('The connection ID used to set the metadata on.'),
        ).or(
          type('string[]').describe(
            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
        provider_config_key: type('string').describe(
          'The integration ID used to create the connection (aka Unique Key).',
        ),
        metadata: type({}),
      }),
    )
    .output(
      type({
        'connection_id?': type(
          type('string').describe(
            'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
          ),
        ).or(
          type('string[]').describe(
            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
        'provider_config_key?': type('string').describe(
          'The integration ID used to create the connection (aka Unique Key).',
        ),
        'metadata?': type({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsMetadata: t.procedure
    .input(
      type({
        connection_id: type(
          type('string').describe(
            'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
          ),
        ).or(
          type('string[]').describe(
            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
        provider_config_key: type('string').describe(
          'The integration ID used to create the connection (aka Unique Key).',
        ),
        metadata: type({}),
      }),
    )
    .output(
      type({
        'connection_id?': type(
          type('string').describe(
            'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
          ),
        ).or(
          type('string[]').describe(
            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
        'provider_config_key?': type('string').describe(
          'The integration ID used to create the connection (aka Unique Key).',
        ),
        'metadata?': type({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsConnectionIdToolsNameCalls: t.procedure
    .input(
      type({
        connectionId: 'string',
        name: 'string',
        'input?': type('unknown').describe(
          "Input matching the tool's schema. Omit for tools that take no input.",
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
