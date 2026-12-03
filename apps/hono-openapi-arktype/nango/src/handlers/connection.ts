import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagsSchema,
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  ConnectionFullSchema,
  BadRequestResponse,
} from '../components'

export const connectionHandler = new Hono()
  .get(
    '/connection',
    describeRoute({
      summary: 'List connections (deprecated)',
      description:
        'Returns a list of connections without credentials. This endpoint is deprecated, use the /connections endpoint instead.',
      responses: {
        '200': {
          description: 'Successfully returned a list of connections',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  connections: type(
                    type({
                      id: type('number.integer').describe(
                        'The internal Nango ID used for the connection.',
                      ),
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
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'connectionId?': 'string',
        'search?': 'string',
        'endUserId?': 'string',
        'endUserOrganizationId?': 'string',
        'tags?': TagsSchema,
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection',
    describeRoute({
      summary: 'Add a connection (deprecated)',
      description:
        'Adds a connection for which you already have credentials. This endpoint is deprecated, use the /connections endpoint instead.',
      responses: {
        '200': { description: 'Successfully created an integrations' },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        },
      },
    }),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connection/:connectionId',
    describeRoute({
      summary: 'Get a connection (deprecated)',
      description:
        'Returns a specific connection with credentials. This endpoint is deprecated, use the /connections/{connectionId} endpoint instead.',
      responses: {
        '200': {
          description: 'Successfully returned a connection',
          content: { 'application/json': { schema: resolver(ConnectionFullSchema) } },
        },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        },
        '404': {
          description: 'Unknown Connection',
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        },
        '424': {
          description: 'Connection refresh exhausted',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type({
                    'code?': type('string').describe('The error code'),
                    'message?': type('string').describe('A human-readable error message'),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ connectionId: 'string' })),
    validator(
      'query',
      type({
        provider_config_key: 'string',
        'force_refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'refresh_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connection/:connectionId',
    describeRoute({
      summary: 'Delete a connection (deprecated)',
      description:
        'Deletes a specific connection. This endpoint is deprecated, use the /connections/{connectionId} endpoint instead.',
      responses: {
        '200': {
          description: 'Successfully deleted an connection',
          content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
        },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        },
        '404': {
          description: 'Unknown connection',
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        },
      },
    }),
    validator('param', type({ connectionId: 'string' })),
    validator('query', type({ provider_config_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection/metadata',
    describeRoute({
      summary: 'Set connection metadata (deprecated)',
      description:
        'Set custom metadata for the connection or connections. If updating multiple connections pass in an array of connection ids instead of a string. This endpoint is deprecated, use the /connections/metadata endpoint instead.',
      responses: {
        '201': {
          description: 'Successfully set the metadata for the connections',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        },
      },
    }),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connection/metadata',
    describeRoute({
      summary: 'Edit connection metadata (deprecated)',
      description:
        'Edit custom metadata for the connection or connections (only overrides specified properties, not the entire metadata). If updating multiple connections pass in an array of connection ids instead of a string. This endpoint is deprecated, use the /connections/metadata endpoint instead.',
      responses: {
        '200': {
          description: 'Successfully updated the metadata for the connections',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': BadRequestResponse,
      },
    }),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection/:connectionId/metadata',
    describeRoute({
      summary: 'Set connection metadata (deprecated)',
      description: 'Set custom metadata for the connection.',
      deprecated: true,
      responses: {
        '201': { description: 'Successfully created an integrations' },
        '400': BadRequestResponse,
      },
    }),
    validator('param', type({ connectionId: 'string' })),
    validator('header', type({ 'provider-config-key': 'string' })),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connection/:connectionId/metadata',
    describeRoute({
      summary: 'Edit connection metadata (deprecated)',
      description:
        'Edit custom metadata for the connection (only overrides specified properties, not the entire metadata).',
      deprecated: true,
      responses: {
        '200': {
          description: 'Successfully updated the metadata',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '400': BadRequestResponse,
      },
    }),
    validator('param', type({ connectionId: 'string' })),
    validator('header', type({ 'provider-config-key': 'string' })),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
