import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          connection_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The connection ID used to create the connection.',
            }),
          ),
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID that you created on Nango.',
          }),
          access_token: Schema.optionalKey(
            Schema.String.annotate({ description: '(OAuth 2, required) Existing access token.' }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description: '(OAuth 2, optional) Pass the refresh token if you have it.',
            }),
          ),
          expires_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '(OAuth 2, optional) Safer and preferred.' }),
          ),
          expires_in: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: '(OAuth 2, optional) In seconds.',
            }),
          ),
          no_expiration: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
            }),
          ),
          oauth_client_id_override: Schema.optionalKey(
            Schema.String.annotate({
              description: "(OAuth2, optional) Override the integration's OAuth client id",
            }),
          ),
          oauth_client_secret_override: Schema.optionalKey(
            Schema.String.annotate({
              description: "(OAuth2, optional) Override the integration's OAuth client secret",
            }),
          ),
          oauth_token: Schema.optionalKey(
            Schema.String.annotate({
              description: '(OAuth 1, required) The client token to be attached to the connection.',
            }),
          ),
          oauth_token_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '(OAuth 1, required) The client token secret to be attached to the connection.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                '(OAuth, required for some APIs) Metadata to be attached to the connection.',
            }),
          ),
          connection_config: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: '(Basic, required) username to be attached to the connection.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: '(Basic, required) password to be attached to the connection.',
            }),
          ),
          api_key: Schema.optionalKey(
            Schema.String.annotate({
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionFullSchema)),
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
        '404': {
          description: 'Unknown Connection',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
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
        '404': {
          description: 'Unknown connection',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ provider_config_key: Schema.String })),
    ),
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
        '400': BadRequestResponse,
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'provider-config-key': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '400': BadRequestResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'provider-config-key': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
