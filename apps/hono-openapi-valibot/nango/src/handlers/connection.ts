import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  connections: v.array(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The internal Nango ID used for the connection.'),
                      ),
                      connection_id: v.pipe(
                        v.string(),
                        v.description('The connection ID used to create the connection.'),
                      ),
                      provider: v.pipe(v.string(), v.description('The Nango API Configuration.')),
                      provider_config_key: v.pipe(
                        v.string(),
                        v.description(
                          'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
                        ),
                      ),
                      created: v.pipe(v.string(), v.description('Connection creation date.')),
                      metadata: v.pipe(
                        v.union([v.object({}), v.null()]),
                        v.description('Custom metadata attached to the connection'),
                      ),
                      tags: TagsSchema,
                      errors: v.pipe(
                        v.array(ConnectionErrorSchema),
                        v.description(
                          'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
                        ),
                      ),
                      end_user: v.optional(
                        v.pipe(
                          v.union([ConnectionEndUserSchema, v.null()]),
                          v.metadata({ deprecated: true }),
                        ),
                      ),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          connectionId: v.string(),
          search: v.string(),
          endUserId: v.string(),
          endUserOrganizationId: v.string(),
          tags: TagsSchema,
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
        },
      },
    }),
    validator(
      'json',
      v.object({
        connection_id: v.optional(
          v.pipe(v.string(), v.description('The connection ID used to create the connection.')),
        ),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID that you created on Nango.'),
        ),
        access_token: v.optional(
          v.pipe(v.string(), v.description('(OAuth 2, required) Existing access token.')),
        ),
        refresh_token: v.optional(
          v.pipe(
            v.string(),
            v.description('(OAuth 2, optional) Pass the refresh token if you have it.'),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('(OAuth 2, optional) Safer and preferred.'),
          ),
        ),
        expires_in: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('(OAuth 2, optional) In seconds.')),
        ),
        no_expiration: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
            ),
          ),
        ),
        oauth_client_id_override: v.optional(
          v.pipe(
            v.string(),
            v.description("(OAuth2, optional) Override the integration's OAuth client id"),
          ),
        ),
        oauth_client_secret_override: v.optional(
          v.pipe(
            v.string(),
            v.description("(OAuth2, optional) Override the integration's OAuth client secret"),
          ),
        ),
        oauth_token: v.optional(
          v.pipe(
            v.string(),
            v.description('(OAuth 1, required) The client token to be attached to the connection.'),
          ),
        ),
        oauth_token_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(OAuth 1, required) The client token secret to be attached to the connection.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
            ),
          ),
        ),
        connection_config: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
            ),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.string(),
            v.description('(Basic, required) username to be attached to the connection.'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description('(Basic, required) password to be attached to the connection.'),
          ),
        ),
        api_key: v.optional(
          v.pipe(
            v.string(),
            v.description('(API Key, required) API key to be attached to the connection.'),
          ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
        },
        '404': {
          description: 'Unknown Connection',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
        },
        '424': {
          description: 'Connection refresh exhausted',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        code: v.pipe(v.string(), v.description('The error code')),
                        message: v.pipe(
                          v.string(),
                          v.description('A human-readable error message'),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ connectionId: v.string() })),
    validator(
      'query',
      v.object({
        provider_config_key: v.string(),
        force_refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        refresh_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ success: v.boolean() }))) },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
        },
        '404': {
          description: 'Unknown connection',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
        },
      },
    }),
    validator('param', v.object({ connectionId: v.string() })),
    validator('query', v.object({ provider_config_key: v.string() })),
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
                v.partial(
                  v.object({
                    connection_id: v.union([
                      v.pipe(
                        v.string(),
                        v.description(
                          'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
                        ),
                        v.metadata({ examples: ['connection-123'] }),
                      ),
                      v.pipe(
                        v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
                        v.description(
                          'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
                        ),
                      ),
                    ]),
                    provider_config_key: v.pipe(
                      v.string(),
                      v.description(
                        'The integration ID used to create the connection (aka Unique Key).',
                      ),
                    ),
                    metadata: v.object({}),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
        },
      },
    }),
    validator(
      'json',
      v.object({
        connection_id: v.union([
          v.pipe(
            v.string(),
            v.description('The connection ID used to set the metadata on.'),
            v.metadata({ examples: ['connection-123'] }),
          ),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
            v.description(
              'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            ),
          ),
        ]),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used to create the connection (aka Unique Key).'),
        ),
        metadata: v.object({}),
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
                v.partial(
                  v.object({
                    connection_id: v.union([
                      v.pipe(
                        v.string(),
                        v.description(
                          'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
                        ),
                        v.metadata({ examples: ['connection-123'] }),
                      ),
                      v.pipe(
                        v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
                        v.description(
                          'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
                        ),
                      ),
                    ]),
                    provider_config_key: v.pipe(
                      v.string(),
                      v.description(
                        'The integration ID used to create the connection (aka Unique Key).',
                      ),
                    ),
                    metadata: v.object({}),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
      },
    }),
    validator(
      'json',
      v.object({
        connection_id: v.union([
          v.pipe(
            v.string(),
            v.description(
              'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
            ),
            v.metadata({ examples: ['connection-123'] }),
          ),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
            v.description(
              'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            ),
          ),
        ]),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used to create the connection (aka Unique Key).'),
        ),
        metadata: v.object({}),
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
    validator('param', v.object({ connectionId: v.string() })),
    validator('header', v.object({ 'provider-config-key': v.string() })),
    validator('json', v.object({})),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': BadRequestResponse,
      },
    }),
    validator('param', v.object({ connectionId: v.string() })),
    validator('header', v.object({ 'provider-config-key': v.string() })),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
