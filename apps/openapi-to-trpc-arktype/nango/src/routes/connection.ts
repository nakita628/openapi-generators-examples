import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  ConnectionFullSchema,
  TagsSchema,
} from '../components'

const t = initTRPC.create()

export const connectionRouter = t.router({
  getConnection: t.procedure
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
  postConnection: t.procedure
    .input(
      type({
        'connection_id?': type('string').describe(
          'The connection ID used to create the connection.',
        ),
        provider_config_key: type('string').describe(
          'The integration ID that you created on Nango.',
        ),
        'access_token?': type('string').describe('(OAuth 2, required) Existing access token.'),
        'refresh_token?': type('string').describe(
          '(OAuth 2, optional) Pass the refresh token if you have it.',
        ),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('(OAuth 2, optional) Safer and preferred.'),
        'expires_in?': type('number.integer').describe('(OAuth 2, optional) In seconds.'),
        'no_expiration?': type('boolean').describe(
          "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
        ),
        'oauth_client_id_override?': type('string').describe(
          "(OAuth2, optional) Override the integration's OAuth client id",
        ),
        'oauth_client_secret_override?': type('string').describe(
          "(OAuth2, optional) Override the integration's OAuth client secret",
        ),
        'oauth_token?': type('string').describe(
          '(OAuth 1, required) The client token to be attached to the connection.',
        ),
        'oauth_token_secret?': type('string').describe(
          '(OAuth 1, required) The client token secret to be attached to the connection.',
        ),
        'metadata?': type({}).describe(
          '(OAuth, required for some APIs) Metadata to be attached to the connection.',
        ),
        'connection_config?': type({}).describe(
          '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
        ),
        'username?': type('string').describe(
          '(Basic, required) username to be attached to the connection.',
        ),
        'password?': type('string').describe(
          '(Basic, required) password to be attached to the connection.',
        ),
        'api_key?': type('string').describe(
          '(API Key, required) API key to be attached to the connection.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionConnectionId: t.procedure
    .input(
      type({
        connectionId: 'string',
        provider_config_key: 'string',
        'force_refresh?': 'boolean',
        'refresh_token?': 'boolean',
      }),
    )
    .output(ConnectionFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionConnectionId: t.procedure
    .input(type({ connectionId: 'string', provider_config_key: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionMetadata: t.procedure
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
  patchConnectionMetadata: t.procedure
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
  postConnectionConnectionIdMetadata: t.procedure
    .input(type({ connectionId: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionConnectionIdMetadata: t.procedure
    .input(type({ connectionId: 'string', body: type({}) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
