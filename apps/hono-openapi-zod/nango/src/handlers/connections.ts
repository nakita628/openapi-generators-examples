import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  connections: z.array(
                    z.object({
                      id: z
                        .int()
                        .meta({ description: 'The internal Nango ID used for the connection.' }),
                      connection_id: z
                        .string()
                        .meta({ description: 'The connection ID used to create the connection.' }),
                      provider: z.string().meta({ description: 'The Nango API Configuration.' }),
                      provider_config_key: z
                        .string()
                        .meta({
                          description:
                            'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
                        }),
                      created: z.string().meta({ description: 'Connection creation date.' }),
                      metadata: z
                        .union([z.object({}), z.null()])
                        .meta({ description: 'Custom metadata attached to the connection' }),
                      tags: TagsSchema,
                      errors: z
                        .array(ConnectionErrorSchema)
                        .meta({
                          description:
                            'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
                        }),
                      end_user: z
                        .union([ConnectionEndUserSchema, z.null()])
                        .meta({ deprecated: true })
                        .exactOptional(),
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
      z.object({
        connectionId: z.string().exactOptional(),
        search: z.string().exactOptional(),
        endUserId: z.string().exactOptional(),
        endUserOrganizationId: z.string().exactOptional(),
        tags: TagsSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID that you created on Nango.' }),
        metadata: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({ description: 'The connection ID used to create the connection.' })
          .exactOptional(),
        connection_config: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
          })
          .exactOptional(),
        credentials: z
          .union([
            OAuth1CredentialsSchema,
            OAuth2CredentialsSchema,
            BasicApiCredentialsSchema,
            ApiKeyCredentialsSchema,
            OAuth2ClientCredentialsSchema,
            UnauthCredentialsWithTypeSchema,
            TbaCredentialsSchema,
            z.strictObject({
              type: z.literal('APP'),
              app_id: z.string(),
              installation_id: z.string(),
            }),
          ])
          .meta({ description: 'The credentials to be attached to the connection.' }),
        tags: TagsSchema.exactOptional(),
        end_user: EndUserSchema.meta({
          description: 'Deprecated, use tags instead',
          deprecated: true,
        }).exactOptional(),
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
                z.object({
                  error: z
                    .object({
                      code: z.string().meta({ description: 'The error code' }).exactOptional(),
                      message: z
                        .string()
                        .meta({ description: 'A human-readable error message' })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ connectionId: z.string() })),
    validator(
      'query',
      z.object({
        provider_config_key: z.string(),
        force_refresh: z.stringbool().exactOptional(),
        refresh_token: z.stringbool().exactOptional(),
        refresh_github_app_jwt_token: z.stringbool().exactOptional(),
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
            'application/json': {
              schema: resolver(z.object({ success: z.boolean().exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ connectionId: z.string() })),
    validator('query', z.object({ provider_config_key: z.string() })),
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
            'application/json': {
              schema: resolver(z.object({ success: z.boolean().exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ connectionId: z.string() })),
    validator('query', z.object({ provider_config_key: z.string() })),
    validator(
      'json',
      z.object({
        tags: TagsSchema.exactOptional(),
        webhook_url_override: z
          .string()
          .meta({
            description:
              "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
          })
          .exactOptional(),
        end_user: EndUserSchema.meta({
          description: 'Deprecated, use tags instead',
          deprecated: true,
        }).exactOptional(),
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
                z.object({
                  connection_id: z
                    .xor([
                      z
                        .string()
                        .meta({
                          description:
                            'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
                          examples: ['connection-123'],
                        }),
                      z
                        .array(z.string().meta({ examples: ['connection-123'] }))
                        .meta({
                          description:
                            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
                        }),
                    ])
                    .exactOptional(),
                  provider_config_key: z
                    .string()
                    .meta({
                      description:
                        'The integration ID used to create the connection (aka Unique Key).',
                    })
                    .exactOptional(),
                  metadata: z.object({}).exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        connection_id: z.xor([
          z
            .string()
            .meta({
              description: 'The connection ID used to set the metadata on.',
              examples: ['connection-123'],
            }),
          z
            .array(z.string().meta({ examples: ['connection-123'] }))
            .meta({
              description:
                'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
        ]),
        provider_config_key: z
          .string()
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
        metadata: z.object({}),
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
                z.object({
                  connection_id: z
                    .xor([
                      z
                        .string()
                        .meta({
                          description:
                            'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
                          examples: ['connection-123'],
                        }),
                      z
                        .array(z.string().meta({ examples: ['connection-123'] }))
                        .meta({
                          description:
                            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
                        }),
                    ])
                    .exactOptional(),
                  provider_config_key: z
                    .string()
                    .meta({
                      description:
                        'The integration ID used to create the connection (aka Unique Key).',
                    })
                    .exactOptional(),
                  metadata: z.object({}).exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        connection_id: z.xor([
          z
            .string()
            .meta({
              description:
                'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
              examples: ['connection-123'],
            }),
          z
            .array(z.string().meta({ examples: ['connection-123'] }))
            .meta({
              description:
                'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
        ]),
        provider_config_key: z
          .string()
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
        metadata: z.object({}),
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
    validator('param', z.object({ connectionId: z.string(), name: z.string() })),
    validator('header', z.object({ 'provider-config-key': z.string().exactOptional() })),
    validator(
      'json',
      z.strictObject({
        input: z
          .any()
          .meta({
            description: "Input matching the tool's schema. Omit for tools that take no input.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
