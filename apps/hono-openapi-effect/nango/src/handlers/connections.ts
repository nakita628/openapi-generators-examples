import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    connections: Schema.Array(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The internal Nango ID used for the connection.',
                        }),
                        connection_id: Schema.String.annotate({
                          description: 'The connection ID used to create the connection.',
                        }),
                        provider: Schema.String.annotate({
                          description: 'The Nango API Configuration.',
                        }),
                        provider_config_key: Schema.String.annotate({
                          description:
                            'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
                        }),
                        created: Schema.String.annotate({
                          description: 'Connection creation date.',
                        }),
                        metadata: Schema.Union([Schema.Struct({}), Schema.Null]).annotate({
                          description: 'Custom metadata attached to the connection',
                        }),
                        tags: TagsSchema,
                        errors: Schema.Array(ConnectionErrorSchema).annotate({
                          description:
                            'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
                        }),
                        end_user: Schema.optionalKey(
                          Schema.Union([ConnectionEndUserSchema, Schema.Null]).annotate({
                            jsonSchemaDeprecated: true,
                          }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          endUserId: Schema.optionalKey(Schema.String),
          endUserOrganizationId: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(TagsSchema),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionFullSchema)),
            },
          },
        },
        '400': BadRequestResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID that you created on Nango.',
          }),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                '(OAuth, required for some APIs) Metadata to be attached to the connection.',
            }),
          ),
          connection_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The connection ID used to create the connection.',
            }),
          ),
          connection_config: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
            }),
          ),
          credentials: Schema.Union([
            OAuth1CredentialsSchema,
            OAuth2CredentialsSchema,
            BasicApiCredentialsSchema,
            ApiKeyCredentialsSchema,
            OAuth2ClientCredentialsSchema,
            UnauthCredentialsWithTypeSchema,
            TbaCredentialsSchema,
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literal('APP'),
                app_id: Schema.String,
                installation_id: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['type', 'app_id', 'installation_id'].includes(key),
                ),
              ),
            ),
          ]).annotate({ description: 'The credentials to be attached to the connection.' }),
          tags: Schema.optionalKey(TagsSchema),
          end_user: Schema.optionalKey(
            EndUserSchema.annotate({
              description: 'Deprecated, use tags instead',
              jsonSchemaDeprecated: true,
            }),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionFullSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        '424': {
          description: 'Connection refresh exhausted',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The error code' }),
                        ),
                        message: Schema.optionalKey(
                          Schema.String.annotate({ description: 'A human-readable error message' }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String,
          force_refresh: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          refresh_github_app_jwt_token: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ provider_config_key: Schema.String })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ provider_config_key: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(TagsSchema),
          webhook_url_override: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
            }),
          ),
          end_user: Schema.optionalKey(
            EndUserSchema.annotate({
              description: 'Deprecated, use tags instead',
              jsonSchemaDeprecated: true,
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    connection_id: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description:
                            'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
                          jsonSchemaExamples: ['connection-123'],
                        }),
                        Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] }),
                        ).annotate({
                          description:
                            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
                        }),
                      ]),
                    ),
                    provider_config_key: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The integration ID used to create the connection (aka Unique Key).',
                      }),
                    ),
                    metadata: Schema.optionalKey(Schema.Struct({})),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_id: Schema.Union([
            Schema.String.annotate({
              description: 'The connection ID used to set the metadata on.',
              jsonSchemaExamples: ['connection-123'],
            }),
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] }),
            ).annotate({
              description:
                'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
          ]),
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
          metadata: Schema.Struct({}),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    connection_id: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description:
                            'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
                          jsonSchemaExamples: ['connection-123'],
                        }),
                        Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] }),
                        ).annotate({
                          description:
                            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
                        }),
                      ]),
                    ),
                    provider_config_key: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The integration ID used to create the connection (aka Unique Key).',
                      }),
                    ),
                    metadata: Schema.optionalKey(Schema.Struct({})),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_id: Schema.Union([
            Schema.String.annotate({
              description:
                'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
              jsonSchemaExamples: ['connection-123'],
            }),
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] }),
            ).annotate({
              description:
                'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
          ]),
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
          metadata: Schema.Struct({}),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String, name: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'provider-config-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            input: Schema.optionalKey(
              Schema.Unknown.annotate({
                description: "Input matching the tool's schema. Omit for tools that take no input.",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['input'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
