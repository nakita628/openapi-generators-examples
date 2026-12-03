import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StdErrorSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ForbiddenResponse,
  ServerErrorResponse,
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

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    describeRoute({
      summary: 'List environments',
      description:
        'List environments in the authenticated account. Optionally filter by an exact environment name.',
      responses: {
        '200': {
          description: 'Successfully listed environments',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Array(
                      Type.Object({
                        id: Type.Integer({
                          description: 'Numeric environment ID.',
                          examples: [123],
                        }),
                        uuid: Type.String({
                          format: 'uuid',
                          description:
                            'Environment UUID. Use this in account-level API calls for this environment.',
                          examples: ['123e4567-e89b-12d3-a456-426614174000'],
                        }),
                        name: Type.String({
                          description: 'The environment name.',
                          examples: ['staging'],
                        }),
                        is_production: Type.Boolean({
                          description: 'Whether the environment is production.',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ pattern: '^[a-z0-9_-]+$', maxLength: 255 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments',
    describeRoute({
      summary: 'Create an environment',
      description: 'Create a new environment',
      responses: {
        '200': {
          description: 'Successfully created an environment',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      id: Type.Integer({ examples: [123] }),
                      uuid: Type.String({
                        format: 'uuid',
                        examples: ['123e4567-e89b-12d3-a456-426614174000'],
                      }),
                      name: Type.String({ examples: ['staging'] }),
                      is_production: Type.Boolean(),
                      callback_url: Type.String({ format: 'uri' }),
                      slack_notifications: Type.Boolean(),
                      otlp_endpoint: Type.Union([Type.String(), Type.Null()]),
                      otlp_headers: Type.Array(
                        Type.Object({ name: Type.String(), value: Type.String() }),
                      ),
                      webhooks: Type.Object({
                        primary_url: Type.Union([Type.String(), Type.Null()]),
                        secondary_url: Type.Union([Type.String(), Type.Null()]),
                        on_sync_completion_always: Type.Optional(Type.Boolean({ default: true })),
                        on_auth_creation: Type.Optional(Type.Boolean({ default: true })),
                        on_auth_refresh_error: Type.Optional(Type.Boolean({ default: true })),
                        on_sync_error: Type.Optional(Type.Boolean({ default: true })),
                        on_async_action_completion: Type.Optional(Type.Boolean({ default: true })),
                        on_connection_deletion: Type.Optional(Type.Boolean({ default: true })),
                        signing_key: Type.String({
                          format: 'uuid',
                          examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
                        }),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': {
          description: 'An environment with this name already exists.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({
              pattern: '^[a-z0-9_-]+$',
              maxLength: 255,
              description:
                'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
              examples: ['staging'],
            }),
            is_production: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
              }),
            ),
            callback_url: Type.Optional(
              Type.String({
                format: 'uri',
                description: 'Custom OAuth callback URL for this environment.',
              }),
            ),
            hmac_key: Type.Optional(
              Type.String({
                maxLength: 1000,
                description:
                  'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
                deprecated: true,
              }),
            ),
            hmac_enabled: Type.Optional(
              Type.Boolean({
                description:
                  'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
                deprecated: true,
              }),
            ),
            slack_notifications: Type.Optional(
              Type.Boolean({
                description: 'Whether Slack notifications are enabled for this environment.',
              }),
            ),
            otlp_endpoint: Type.Optional(
              Type.String({
                description:
                  'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
              }),
            ),
            otlp_headers: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    name: Type.String({ minLength: 1, maxLength: 256 }),
                    value: Type.String({ minLength: 1, maxLength: 4000 }),
                  },
                  { additionalProperties: false },
                ),
                {
                  maxItems: 100,
                  description:
                    'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
                },
              ),
            ),
            webhooks: Type.Optional(
              Type.Object(
                {
                  primary_url: Type.Optional(
                    Type.String({
                      description:
                        'First webhook destination. Use an empty string for no destination.',
                    }),
                  ),
                  secondary_url: Type.Optional(
                    Type.String({
                      description:
                        'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
                    }),
                  ),
                  on_sync_completion_always: Type.Optional(
                    Type.Boolean({
                      description:
                        'Send sync completion webhooks even when no records were added, updated, or deleted.',
                      default: true,
                    }),
                  ),
                  on_auth_creation: Type.Optional(
                    Type.Boolean({
                      description: 'Send webhooks when connections are created.',
                      default: true,
                    }),
                  ),
                  on_auth_refresh_error: Type.Optional(
                    Type.Boolean({
                      description: 'Send webhooks when refreshing connection credentials fails.',
                      default: true,
                    }),
                  ),
                  on_sync_error: Type.Optional(
                    Type.Boolean({
                      description: 'Send webhooks when sync functions fail.',
                      default: true,
                    }),
                  ),
                  on_async_action_completion: Type.Optional(
                    Type.Boolean({
                      description:
                        'Send webhooks when deprecated asynchronous action functions complete.',
                      default: true,
                    }),
                  ),
                  on_connection_deletion: Type.Optional(
                    Type.Boolean({
                      description: 'Send webhooks when connections are deleted.',
                      default: true,
                    }),
                  ),
                  signing_key: Type.Optional(
                    Type.String({
                      format: 'uuid',
                      description:
                        'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
                      examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid',
    describeRoute({
      summary: 'Get an environment',
      description: "Retrieve an environment's configuration.",
      responses: {
        '200': {
          description: 'Successfully retrieved an environment',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      id: Type.Integer({ examples: [123] }),
                      uuid: Type.String({
                        format: 'uuid',
                        examples: ['123e4567-e89b-12d3-a456-426614174000'],
                      }),
                      name: Type.String({ examples: ['staging'] }),
                      is_production: Type.Boolean(),
                      callback_url: Type.String({ format: 'uri' }),
                      slack_notifications: Type.Boolean(),
                      otlp_endpoint: Type.Union([Type.String(), Type.Null()]),
                      otlp_headers: Type.Optional(
                        Type.Array(Type.Object({ name: Type.String(), value: Type.String() }), {
                          description: 'Only included when with_secrets=true.',
                        }),
                      ),
                      webhooks: Type.Object({
                        primary_url: Type.Union([Type.String(), Type.Null()]),
                        secondary_url: Type.Union([Type.String(), Type.Null()]),
                        on_sync_completion_always: Type.Boolean(),
                        on_auth_creation: Type.Boolean(),
                        on_auth_refresh_error: Type.Boolean(),
                        on_sync_error: Type.Boolean(),
                        on_async_action_completion: Type.Boolean(),
                        on_connection_deletion: Type.Boolean(),
                        signing_key: Type.Optional(
                          Type.String({
                            description:
                              'Current webhook signing key. Only included when with_secrets=true.',
                            examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
                          }),
                        ),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentUuid: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          with_secrets: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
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
    '/environments/:environmentUuid',
    describeRoute({
      summary: 'Delete an environment',
      description: 'Delete an environment',
      responses: {
        '204': { description: 'Successfully deleted the environment' },
        '400': {
          description: 'Cannot delete the reserved `prod` environment.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentUuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentUuid',
    describeRoute({
      operationId: 'updateEnvironment',
      summary: 'Update an environment',
      description: 'Update an environment',
      responses: {
        '200': {
          description: 'Successfully updated the environment.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ success: Type.Literal(true, { examples: [true] }) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': {
          description: 'An environment with this name already exists.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentUuid: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({
                pattern: '^[a-z0-9_-]+$',
                maxLength: 255,
                description:
                  'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
                examples: ['staging'],
              }),
            ),
            is_production: Type.Optional(
              Type.Boolean({
                description:
                  'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
              }),
            ),
            callback_url: Type.Optional(
              Type.String({
                format: 'uri',
                description: 'Custom OAuth callback URL for this environment.',
              }),
            ),
            slack_notifications: Type.Optional(
              Type.Boolean({
                description: 'Whether Slack notifications are enabled for this environment.',
              }),
            ),
            otlp_endpoint: Type.Optional(
              Type.String({
                description:
                  'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
              }),
            ),
            otlp_headers: Type.Optional(
              Type.Array(
                Type.Object({
                  name: Type.String({ minLength: 1, maxLength: 256 }),
                  value: Type.String({ minLength: 1, maxLength: 4000 }),
                }),
                {
                  maxItems: 100,
                  description:
                    'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
                },
              ),
            ),
            webhooks: Type.Optional(
              Type.Object(
                {
                  primary_url: Type.Optional(
                    Type.Union([
                      Type.String({
                        description:
                          'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  secondary_url: Type.Optional(
                    Type.Union([
                      Type.String({
                        description:
                          'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  on_sync_completion_always: Type.Optional(
                    Type.Boolean({
                      description:
                        'Send sync completion webhooks even when no records were added, updated, or deleted.',
                    }),
                  ),
                  on_auth_creation: Type.Optional(
                    Type.Boolean({ description: 'Send webhooks when connections are created.' }),
                  ),
                  on_auth_refresh_error: Type.Optional(
                    Type.Boolean({
                      description: 'Send webhooks when refreshing connection credentials fails.',
                    }),
                  ),
                  on_sync_error: Type.Optional(
                    Type.Boolean({ description: 'Send webhooks when sync functions fail.' }),
                  ),
                  on_async_action_completion: Type.Optional(
                    Type.Boolean({
                      description: 'Send webhooks when asynchronous action functions complete.',
                    }),
                  ),
                  on_connection_deletion: Type.Optional(
                    Type.Boolean({ description: 'Send webhooks when connections are deleted.' }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Partial webhook settings. Omitted fields retain their existing values.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid/api-keys',
    describeRoute({
      summary: 'List environment API keys',
      description: 'Returns a list of Environment API keys in an environment.',
      responses: {
        '200': {
          description: 'Successfully listed Environment API keys',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Array(
                      Type.Object({
                        id: Type.Integer({ description: 'Numeric API-key ID.', examples: [456] }),
                        uuid: Type.String({
                          format: 'uuid',
                          description: 'API-key UUID.',
                          examples: ['123e4567-e89b-12d3-a456-426614174001'],
                        }),
                        display_name: Type.String({ examples: ['provisioned-ci'] }),
                        scopes: Type.Array(Type.String()),
                        last_used_at: Type.Union([
                          Type.String({ format: 'date-time' }),
                          Type.Null(),
                        ]),
                        created_at: Type.String({ format: 'date-time' }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentUuid: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ display_name: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments/:environmentUuid/api-keys',
    describeRoute({
      summary: 'Create an environment API key',
      description: 'Create a new environment API key',
      responses: {
        '200': {
          description: 'Successfully created an Environment API key',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      id: Type.Integer({ description: 'Numeric key ID.', examples: [456] }),
                      uuid: Type.String({
                        format: 'uuid',
                        description: 'API key UUID. Use this to delete the key later.',
                        examples: ['123e4567-e89b-12d3-a456-426614174001'],
                      }),
                      display_name: Type.String({ examples: ['provisioned-ci'] }),
                      scopes: Type.Array(Type.String(), {
                        description:
                          'Scopes granted to the key. `environment:*` when no scopes were specified.',
                        examples: [['environment:deploy']],
                      }),
                      secret: Type.String({
                        description: 'The API key secret. Store it now; it is not returned again.',
                      }),
                      created_at: Type.String({ format: 'date-time' }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': {
          description: 'A key with this display name already exists in the environment.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environmentUuid: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            display_name: Type.String({
              minLength: 1,
              maxLength: 255,
              description: 'Display name for the key. Must be unique within the environment.',
              examples: ['provisioned-ci'],
            }),
            scopes: Type.Optional(
              Type.Array(Type.String(), {
                minItems: 1,
                description:
                  'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
                examples: [['environment:deploy']],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    describeRoute({
      summary: 'Get an environment API key',
      description: 'Retrieve an Environment API key, including its secret.',
      responses: {
        '200': {
          description: 'Successfully retrieved the Environment API key',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      id: Type.Integer({ examples: [456] }),
                      uuid: Type.String({
                        format: 'uuid',
                        examples: ['123e4567-e89b-12d3-a456-426614174001'],
                      }),
                      display_name: Type.String({ examples: ['provisioned-ci'] }),
                      scopes: Type.Array(Type.String()),
                      secret: Type.String({ description: 'The Environment API-key secret.' }),
                      last_used_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      created_at: Type.String({ format: 'date-time' }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentUuid: Type.String({ format: 'uuid' }),
          keyUuid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    describeRoute({
      summary: 'Delete an environment API key',
      description: 'Delete an environment API key',
      responses: {
        '200': {
          description: 'Successfully deleted the Environment API key',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Boolean({ examples: [true] }) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentUuid: Type.String({ format: 'uuid' }),
          keyUuid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    describeRoute({
      summary: 'Update an environment API key',
      description:
        'Change the display name and/or scopes of an Environment API key. Requires an Account API key with the `account:environments:api_keys:update` scope.',
      responses: {
        '200': {
          description: 'Successfully updated the Environment API key',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      id: Type.Integer({ examples: [456] }),
                      uuid: Type.String({
                        format: 'uuid',
                        examples: ['123e4567-e89b-12d3-a456-426614174001'],
                      }),
                      display_name: Type.String({ examples: ['provisioned-ci'] }),
                      scopes: Type.Array(Type.String(), { examples: [['environment:deploy']] }),
                      last_used_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      created_at: Type.String({ format: 'date-time' }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': {
          description: 'A key with this display name already exists in the environment.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentUuid: Type.String({ format: 'uuid' }),
          keyUuid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            display_name: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 255,
                description: 'New display name for the key. Must be unique within the environment.',
                examples: ['provisioned-ci'],
              }),
            ),
            scopes: Type.Optional(
              Type.Array(Type.String(), {
                minItems: 1,
                description:
                  "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
                examples: [['environment:deploy']],
              }),
            ),
          },
          { additionalProperties: false, minProperties: 1 },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
