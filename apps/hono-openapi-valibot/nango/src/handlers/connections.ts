import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiKeyCredentialsSchema,
  BasicApiCredentialsSchema,
  OAuth1CredentialsSchema,
  OAuth2ClientCredentialsSchema,
  OAuth2CredentialsSchema,
  TbaCredentialsSchema,
  UnauthCredentialsWithTypeSchema,
  TagsSchema,
  ConnectionEndUserSchema,
  EndUserSchema,
  ConnectionErrorSchema,
  ConnectionFullSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
} from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    describeRoute({
      summary: 'List connections',
      description: 'Returns a list of connections without credentials',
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
        '400': BadRequestResponse,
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
    '/connections',
    describeRoute({
      summary: 'Upsert a connection',
      description: 'Upserts a connection for which you already have credentials.',
      responses: {
        '200': {
          description: 'Successfully created an integrations',
          content: { 'application/json': { schema: resolver(ConnectionFullSchema) } },
        },
        '400': BadRequestResponse,
      },
    }),
    validator(
      'json',
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID that you created on Nango.'),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
            ),
          ),
        ),
        connection_id: v.optional(
          v.pipe(v.string(), v.description('The connection ID used to create the connection.')),
        ),
        connection_config: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
            ),
          ),
        ),
        credentials: v.pipe(
          v.union([
            OAuth1CredentialsSchema,
            OAuth2CredentialsSchema,
            BasicApiCredentialsSchema,
            ApiKeyCredentialsSchema,
            OAuth2ClientCredentialsSchema,
            UnauthCredentialsWithTypeSchema,
            TbaCredentialsSchema,
            v.strictObject({
              type: v.literal('APP'),
              app_id: v.string(),
              installation_id: v.string(),
            }),
          ]),
          v.description('The credentials to be attached to the connection.'),
        ),
        tags: v.optional(TagsSchema),
        end_user: v.optional(
          v.pipe(
            EndUserSchema,
            v.description('Deprecated, use tags instead'),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connectionId',
    describeRoute({
      summary: 'Get a connection',
      description: 'Returns a specific connection with credentials',
      responses: {
        '200': {
          description: 'Successfully returned a connection',
          content: { 'application/json': { schema: resolver(ConnectionFullSchema) } },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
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
        refresh_github_app_jwt_token: v.optional(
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
    '/connections/:connectionId',
    describeRoute({
      summary: 'Delete a connection',
      description: 'Deletes a specific connection',
      responses: {
        '200': {
          description: 'Successfully deleted an connection',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ success: v.boolean() }))) },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ connectionId: v.string() })),
    validator('query', v.object({ provider_config_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/:connectionId',
    describeRoute({
      summary: 'Edit a connection',
      description: 'Edit a connection',
      responses: {
        '200': {
          description: 'Successfully updated the connection',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ success: v.boolean() }))) },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ connectionId: v.string() })),
    validator('query', v.object({ provider_config_key: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          tags: TagsSchema,
          webhook_url_override: v.pipe(
            v.string(),
            v.description(
              "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
            ),
          ),
          end_user: v.pipe(
            EndUserSchema,
            v.description('Deprecated, use tags instead'),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections/metadata',
    describeRoute({
      summary: 'Set connection metadata',
      description:
        'Set custom metadata for the connection or connections. If updating multiple connections pass in an array of connection ids instead of a string.',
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
    '/connections/metadata',
    describeRoute({
      summary: 'Edit connection metadata',
      description:
        'Edit custom metadata for the connection or connections (only overrides specified properties, not the entire metadata). If updating multiple connections pass in an array of connection ids instead of a string.',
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
    '/connections/:connectionId/tools/:name/calls',
    describeRoute({
      operationId: 'callTool',
      summary: 'Call a tool',
      description:
        'Calls an enabled tool synchronously and returns its JSON output directly.\nRequires the `environment:tools:call` scope.\n',
      responses: {
        '200': {
          description: "The tool's JSON output, returned directly without a data wrapper.",
          content: { 'application/json': { schema: {} } },
        },
        '400': {
          description:
            'Invalid request, invalid tool input, invalid invocation, or ambiguous connection ID. Supply Provider-Config-Key to disambiguate.',
        },
        '401': UnauthorizedResponse,
        '403': { description: 'Missing permissions or function disabled during invocation.' },
        '404': { description: 'Connection or enabled tool not found.' },
        '500': { description: 'Tool execution failed or a server error occurred.' },
      },
    }),
    validator('param', v.object({ connectionId: v.string(), name: v.string() })),
    validator('header', v.partial(v.object({ 'provider-config-key': v.string() }))),
    validator(
      'json',
      v.partial(
        v.strictObject({
          input: v.pipe(
            v.any(),
            v.description("Input matching the tool's schema. Omit for tools that take no input."),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
