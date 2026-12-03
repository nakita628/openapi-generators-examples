import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        '400': BadRequestResponse,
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
        'refresh_github_app_jwt_token?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
          content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ connectionId: 'string' })),
    validator('query', type({ provider_config_key: 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ connectionId: 'string' })),
    validator('query', type({ provider_config_key: 'string' })),
    validator(
      'json',
      type({
        'tags?': TagsSchema,
        'webhook_url_override?': type('string').describe(
          "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
        ),
        'end_user?': EndUserSchema.describe('Deprecated, use tags instead'),
      }),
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
    validator('param', type({ connectionId: 'string', name: 'string' })),
    validator('header', type({ 'provider-config-key?': 'string' })),
    validator(
      'json',
      type({
        'input?': type('unknown').describe(
          "Input matching the tool's schema. Omit for tools that take no input.",
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
