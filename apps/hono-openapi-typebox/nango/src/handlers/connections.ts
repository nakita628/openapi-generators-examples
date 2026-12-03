import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
        '400': BadRequestResponse,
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
    '/connections',
    describeRoute({
      summary: 'Upsert a connection',
      description: 'Upserts a connection for which you already have credentials.',
      responses: {
        '200': {
          description: 'Successfully created an integrations',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionFullSchema)) },
          },
        },
        '400': BadRequestResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          provider_config_key: Type.String({
            description: 'The integration ID that you created on Nango.',
          }),
          metadata: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  '(OAuth, required for some APIs) Metadata to be attached to the connection.',
              },
            ),
          ),
          connection_id: Type.Optional(
            Type.String({ description: 'The connection ID used to create the connection.' }),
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
          credentials: Type.Union(
            [
              OAuth1CredentialsSchema,
              OAuth2CredentialsSchema,
              BasicApiCredentialsSchema,
              ApiKeyCredentialsSchema,
              OAuth2ClientCredentialsSchema,
              UnauthCredentialsWithTypeSchema,
              TbaCredentialsSchema,
              Type.Object(
                {
                  type: Type.Literal('APP'),
                  app_id: Type.String(),
                  installation_id: Type.String(),
                },
                { additionalProperties: false },
              ),
            ],
            { description: 'The credentials to be attached to the connection.' },
          ),
          tags: Type.Optional(TagsSchema),
          end_user: Type.Optional(EndUserSchema),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionFullSchema)) },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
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
          refresh_github_app_jwt_token: Type.Optional(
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
    '/connections/:connectionId',
    describeRoute({
      summary: 'Delete a connection',
      description: 'Deletes a specific connection',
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
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connectionId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ provider_config_key: Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connectionId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ provider_config_key: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.Optional(TagsSchema),
          webhook_url_override: Type.Optional(
            Type.String({
              description:
                "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
            }),
          ),
          end_user: Type.Optional(EndUserSchema),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connectionId: Type.String(), name: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'provider-config-key': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            input: Type.Optional(
              Type.Any({
                description: "Input matching the tool's schema. Omit for tools that take no input.",
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
