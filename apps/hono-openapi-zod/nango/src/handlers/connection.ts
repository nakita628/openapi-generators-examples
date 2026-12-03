import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        connection_id: z
          .string()
          .meta({ description: 'The connection ID used to create the connection.' })
          .exactOptional(),
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID that you created on Nango.' }),
        access_token: z
          .string()
          .meta({ description: '(OAuth 2, required) Existing access token.' })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({ description: '(OAuth 2, optional) Pass the refresh token if you have it.' })
          .exactOptional(),
        expires_at: z.iso
          .date()
          .meta({ description: '(OAuth 2, optional) Safer and preferred.' })
          .exactOptional(),
        expires_in: z
          .int()
          .meta({ description: '(OAuth 2, optional) In seconds.' })
          .exactOptional(),
        no_expiration: z
          .boolean()
          .meta({
            description:
              "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
          })
          .exactOptional(),
        oauth_client_id_override: z
          .string()
          .meta({ description: "(OAuth2, optional) Override the integration's OAuth client id" })
          .exactOptional(),
        oauth_client_secret_override: z
          .string()
          .meta({
            description: "(OAuth2, optional) Override the integration's OAuth client secret",
          })
          .exactOptional(),
        oauth_token: z
          .string()
          .meta({
            description: '(OAuth 1, required) The client token to be attached to the connection.',
          })
          .exactOptional(),
        oauth_token_secret: z
          .string()
          .meta({
            description:
              '(OAuth 1, required) The client token secret to be attached to the connection.',
          })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
          })
          .exactOptional(),
        connection_config: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
          })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: '(Basic, required) username to be attached to the connection.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: '(Basic, required) password to be attached to the connection.' })
          .exactOptional(),
        api_key: z
          .string()
          .meta({ description: '(API Key, required) API key to be attached to the connection.' })
          .exactOptional(),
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
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
        },
        '404': {
          description: 'Unknown Connection',
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
        },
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
            'application/json': {
              schema: resolver(z.object({ success: z.boolean().exactOptional() })),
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
        '404': {
          description: 'Unknown connection',
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ connectionId: z.string() })),
    validator('query', z.object({ provider_config_key: z.string() })),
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
        '400': BadRequestResponse,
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
    validator('param', z.object({ connectionId: z.string() })),
    validator('header', z.object({ 'provider-config-key': z.string() })),
    validator('json', z.object({})),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': BadRequestResponse,
      },
    }),
    validator('param', z.object({ connectionId: z.string() })),
    validator('header', z.object({ 'provider-config-key': z.string() })),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
