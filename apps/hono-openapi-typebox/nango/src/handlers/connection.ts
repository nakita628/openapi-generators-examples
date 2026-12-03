import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagsSchema,
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  ConnectionFullSchema,
  BadRequestResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    connections: Type.Array(
                      Type.Object({
                        id: Type.Integer({
                          description: 'The internal Nango ID used for the connection.',
                        }),
                        connection_id: Type.String({
                          description: 'The connection ID used to create the connection.',
                        }),
                        provider: Type.String({ description: 'The Nango API Configuration.' }),
                        provider_config_key: Type.String({
                          description:
                            'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
                        }),
                        created: Type.String({ description: 'Connection creation date.' }),
                        metadata: Type.Union([Type.Object({}), Type.Null()], {
                          description: 'Custom metadata attached to the connection',
                        }),
                        tags: TagsSchema,
                        errors: Type.Array(ConnectionErrorSchema, {
                          description:
                            'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
                        }),
                        end_user: Type.Optional(
                          Type.Union([ConnectionEndUserSchema, Type.Null()], { deprecated: true }),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          connectionId: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
          endUserId: Type.Optional(Type.String()),
          endUserOrganizationId: Type.Optional(Type.String()),
          tags: Type.Optional(TagsSchema),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          connection_id: Type.Optional(
            Type.String({ description: 'The connection ID used to create the connection.' }),
          ),
          provider_config_key: Type.String({
            description: 'The integration ID that you created on Nango.',
          }),
          access_token: Type.Optional(
            Type.String({ description: '(OAuth 2, required) Existing access token.' }),
          ),
          refresh_token: Type.Optional(
            Type.String({
              description: '(OAuth 2, optional) Pass the refresh token if you have it.',
            }),
          ),
          expires_at: Type.Optional(
            Type.String({
              format: 'date',
              description: '(OAuth 2, optional) Safer and preferred.',
            }),
          ),
          expires_in: Type.Optional(
            Type.Integer({ description: '(OAuth 2, optional) In seconds.' }),
          ),
          no_expiration: Type.Optional(
            Type.Boolean({
              description:
                "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
            }),
          ),
          oauth_client_id_override: Type.Optional(
            Type.String({
              description: "(OAuth2, optional) Override the integration's OAuth client id",
            }),
          ),
          oauth_client_secret_override: Type.Optional(
            Type.String({
              description: "(OAuth2, optional) Override the integration's OAuth client secret",
            }),
          ),
          oauth_token: Type.Optional(
            Type.String({
              description: '(OAuth 1, required) The client token to be attached to the connection.',
            }),
          ),
          oauth_token_secret: Type.Optional(
            Type.String({
              description:
                '(OAuth 1, required) The client token secret to be attached to the connection.',
            }),
          ),
          metadata: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  '(OAuth, required for some APIs) Metadata to be attached to the connection.',
              },
            ),
          ),
          connection_config: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
              },
            ),
          ),
          username: Type.Optional(
            Type.String({
              description: '(Basic, required) username to be attached to the connection.',
            }),
          ),
          password: Type.Optional(
            Type.String({
              description: '(Basic, required) password to be attached to the connection.',
            }),
          ),
          api_key: Type.Optional(
            Type.String({
              description: '(API Key, required) API key to be attached to the connection.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionFullSchema)) },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
        '404': {
          description: 'Unknown Connection',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
        '424': {
          description: 'Connection refresh exhausted',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        code: Type.Optional(Type.String({ description: 'The error code' })),
                        message: Type.Optional(
                          Type.String({ description: 'A human-readable error message' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ connectionId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          provider_config_key: Type.String(),
          force_refresh: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          refresh_token: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
        '404': {
          description: 'Unknown connection',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connectionId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ provider_config_key: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    connection_id: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
                          examples: ['connection-123'],
                        }),
                        Type.Array(Type.String({ examples: ['connection-123'] }), {
                          description:
                            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
                        }),
                      ]),
                    ),
                    provider_config_key: Type.Optional(
                      Type.String({
                        description:
                          'The integration ID used to create the connection (aka Unique Key).',
                      }),
                    ),
                    metadata: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          connection_id: Type.Union([
            Type.String({
              description: 'The connection ID used to set the metadata on.',
              examples: ['connection-123'],
            }),
            Type.Array(Type.String({ examples: ['connection-123'] }), {
              description:
                'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
          ]),
          provider_config_key: Type.String({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
          metadata: Type.Object({}),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    connection_id: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
                          examples: ['connection-123'],
                        }),
                        Type.Array(Type.String({ examples: ['connection-123'] }), {
                          description:
                            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
                        }),
                      ]),
                    ),
                    provider_config_key: Type.Optional(
                      Type.String({
                        description:
                          'The integration ID used to create the connection (aka Unique Key).',
                      }),
                    ),
                    metadata: Type.Optional(Type.Object({})),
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
      toStandardSchemaV1(
        Type.Object({
          connection_id: Type.Union([
            Type.String({
              description:
                'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
              examples: ['connection-123'],
            }),
            Type.Array(Type.String({ examples: ['connection-123'] }), {
              description:
                'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
          ]),
          provider_config_key: Type.String({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
          metadata: Type.Object({}),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ connectionId: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'provider-config-key': Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': BadRequestResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connectionId: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'provider-config-key': Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
