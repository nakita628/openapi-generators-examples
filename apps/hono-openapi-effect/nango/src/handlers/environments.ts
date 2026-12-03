import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  StdErrorSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ForbiddenResponse,
  ServerErrorResponse,
} from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Numeric environment ID.',
                          jsonSchemaExamples: [123],
                        }),
                        uuid: Schema.String.check(Schema.isUUID()).annotate({
                          description:
                            'Environment UUID. Use this in account-level API calls for this environment.',
                          jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
                        }),
                        name: Schema.String.annotate({
                          description: 'The environment name.',
                          jsonSchemaExamples: ['staging'],
                        }),
                        is_production: Schema.Boolean.annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z0-9_-]+$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()).annotate({
                        jsonSchemaExamples: [123],
                      }),
                      uuid: Schema.String.check(Schema.isUUID()).annotate({
                        jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
                      }),
                      name: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
                      is_production: Schema.Boolean,
                      callback_url: Schema.String.check(
                        Schema.makeFilter((input) => URL.canParse(input)),
                      ),
                      slack_notifications: Schema.Boolean,
                      otlp_endpoint: Schema.NullOr(Schema.String),
                      otlp_headers: Schema.Array(
                        Schema.Struct({ name: Schema.String, value: Schema.String }),
                      ),
                      webhooks: Schema.Struct({
                        primary_url: Schema.NullOr(Schema.String),
                        secondary_url: Schema.NullOr(Schema.String),
                        on_sync_completion_always: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ),
                        on_auth_creation: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ),
                        on_auth_refresh_error: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ),
                        on_sync_error: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ),
                        on_async_action_completion: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ),
                        on_connection_deletion: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ),
                        signing_key: Schema.String.check(Schema.isUUID()).annotate({
                          jsonSchemaExamples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) },
          },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.check(
              Schema.isPattern(/^[a-z0-9_-]+$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
              jsonSchemaExamples: ['staging'],
            }),
            is_production: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
              }),
            ),
            callback_url: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'Custom OAuth callback URL for this environment.',
              }),
            ),
            hmac_key: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
                jsonSchemaDeprecated: true,
              }),
            ),
            hmac_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
                jsonSchemaDeprecated: true,
              }),
            ),
            slack_notifications: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether Slack notifications are enabled for this environment.',
              }),
            ),
            otlp_endpoint: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
              }),
            ),
            otlp_headers: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ),
                    value: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 4000, {
                        expected: 'a string of at most 4000 characters',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['name', 'value'].includes(key)),
                  ),
                ),
              )
                .check(Schema.isMaxLength(100))
                .annotate({
                  description:
                    'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
                }),
            ),
            webhooks: Schema.StructWithRest(
              Schema.Struct({
                primary_url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'First webhook destination. Use an empty string for no destination.',
                  }),
                ),
                secondary_url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
                  }),
                ),
                on_sync_completion_always: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description:
                    'Send sync completion webhooks even when no records were added, updated, or deleted.',
                }),
                on_auth_creation: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ description: 'Send webhooks when connections are created.' }),
                on_auth_refresh_error: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description: 'Send webhooks when refreshing connection credentials fails.',
                }),
                on_sync_error: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ description: 'Send webhooks when sync functions fail.' }),
                on_async_action_completion: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description:
                    'Send webhooks when deprecated asynchronous action functions complete.',
                }),
                on_connection_deletion: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ description: 'Send webhooks when connections are deleted.' }),
                signing_key: Schema.optionalKey(
                  Schema.String.check(Schema.isUUID()).annotate({
                    description:
                      'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
                    jsonSchemaExamples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'primary_url',
                      'secondary_url',
                      'on_sync_completion_always',
                      'on_auth_creation',
                      'on_auth_refresh_error',
                      'on_sync_error',
                      'on_async_action_completion',
                      'on_connection_deletion',
                      'signing_key',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
              }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'is_production',
                'callback_url',
                'hmac_key',
                'hmac_enabled',
                'slack_notifications',
                'otlp_endpoint',
                'otlp_headers',
                'webhooks',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()).annotate({
                        jsonSchemaExamples: [123],
                      }),
                      uuid: Schema.String.check(Schema.isUUID()).annotate({
                        jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
                      }),
                      name: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
                      is_production: Schema.Boolean,
                      callback_url: Schema.String.check(
                        Schema.makeFilter((input) => URL.canParse(input)),
                      ),
                      slack_notifications: Schema.Boolean,
                      otlp_endpoint: Schema.NullOr(Schema.String),
                      otlp_headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({ name: Schema.String, value: Schema.String }),
                        ).annotate({ description: 'Only included when with_secrets=true.' }),
                      ),
                      webhooks: Schema.Struct({
                        primary_url: Schema.NullOr(Schema.String),
                        secondary_url: Schema.NullOr(Schema.String),
                        on_sync_completion_always: Schema.Boolean,
                        on_auth_creation: Schema.Boolean,
                        on_auth_refresh_error: Schema.Boolean,
                        on_sync_error: Schema.Boolean,
                        on_async_action_completion: Schema.Boolean,
                        on_connection_deletion: Schema.Boolean,
                        signing_key: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Current webhook signing key. Only included when with_secrets=true.',
                            jsonSchemaExamples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          with_secrets: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentUuid: Schema.String.check(Schema.isUUID()) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.Literal(true).annotate({ jsonSchemaExamples: [true] }),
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
          description: 'An environment with this name already exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) },
          },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-z0-9_-]+$/),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description:
                  'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
                jsonSchemaExamples: ['staging'],
              }),
            ),
            is_production: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
              }),
            ),
            callback_url: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'Custom OAuth callback URL for this environment.',
              }),
            ),
            slack_notifications: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether Slack notifications are enabled for this environment.',
              }),
            ),
            otlp_endpoint: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
              }),
            ),
            otlp_headers: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 256, {
                      expected: 'a string of at most 256 characters',
                    }),
                  ),
                  value: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 4000, {
                      expected: 'a string of at most 4000 characters',
                    }),
                  ),
                }),
              )
                .check(Schema.isMaxLength(100))
                .annotate({
                  description:
                    'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
                }),
            ),
            webhooks: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  primary_url: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
                    }),
                  ),
                  secondary_url: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
                    }),
                  ),
                  on_sync_completion_always: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Send sync completion webhooks even when no records were added, updated, or deleted.',
                    }),
                  ),
                  on_auth_creation: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Send webhooks when connections are created.',
                    }),
                  ),
                  on_auth_refresh_error: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Send webhooks when refreshing connection credentials fails.',
                    }),
                  ),
                  on_sync_error: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Send webhooks when sync functions fail.',
                    }),
                  ),
                  on_async_action_completion: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Send webhooks when asynchronous action functions complete.',
                    }),
                  ),
                  on_connection_deletion: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Send webhooks when connections are deleted.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'primary_url',
                        'secondary_url',
                        'on_sync_completion_always',
                        'on_auth_creation',
                        'on_auth_refresh_error',
                        'on_sync_error',
                        'on_async_action_completion',
                        'on_connection_deletion',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Partial webhook settings. Omitted fields retain their existing values.',
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'is_production',
                'callback_url',
                'slack_notifications',
                'otlp_endpoint',
                'otlp_headers',
                'webhooks',
              ].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Numeric API-key ID.',
                          jsonSchemaExamples: [456],
                        }),
                        uuid: Schema.String.check(Schema.isUUID()).annotate({
                          description: 'API-key UUID.',
                          jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174001'],
                        }),
                        display_name: Schema.String.annotate({
                          jsonSchemaExamples: ['provisioned-ci'],
                        }),
                        scopes: Schema.Array(Schema.String),
                        last_used_at: Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        created_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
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
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Numeric key ID.',
                        jsonSchemaExamples: [456],
                      }),
                      uuid: Schema.String.check(Schema.isUUID()).annotate({
                        description: 'API key UUID. Use this to delete the key later.',
                        jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174001'],
                      }),
                      display_name: Schema.String.annotate({
                        jsonSchemaExamples: ['provisioned-ci'],
                      }),
                      scopes: Schema.Array(Schema.String).annotate({
                        description:
                          'Scopes granted to the key. `environment:*` when no scopes were specified.',
                        jsonSchemaExamples: [['environment:deploy']],
                      }),
                      secret: Schema.String.annotate({
                        description: 'The API key secret. Store it now; it is not returned again.',
                      }),
                      created_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) },
          },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            display_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Display name for the key. Must be unique within the environment.',
              jsonSchemaExamples: ['provisioned-ci'],
            }),
            scopes: Schema.optionalKey(
              Schema.Array(Schema.String)
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
                  jsonSchemaExamples: [['environment:deploy']],
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['display_name', 'scopes'].includes(key)),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()).annotate({
                        jsonSchemaExamples: [456],
                      }),
                      uuid: Schema.String.check(Schema.isUUID()).annotate({
                        jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174001'],
                      }),
                      display_name: Schema.String.annotate({
                        jsonSchemaExamples: ['provisioned-ci'],
                      }),
                      scopes: Schema.Array(Schema.String),
                      secret: Schema.String.annotate({
                        description: 'The Environment API-key secret.',
                      }),
                      last_used_at: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      created_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentUuid: Schema.String.check(Schema.isUUID()),
          keyUuid: Schema.String.check(Schema.isUUID()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentUuid: Schema.String.check(Schema.isUUID()),
          keyUuid: Schema.String.check(Schema.isUUID()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()).annotate({
                        jsonSchemaExamples: [456],
                      }),
                      uuid: Schema.String.check(Schema.isUUID()).annotate({
                        jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174001'],
                      }),
                      display_name: Schema.String.annotate({
                        jsonSchemaExamples: ['provisioned-ci'],
                      }),
                      scopes: Schema.Array(Schema.String).annotate({
                        jsonSchemaExamples: [['environment:deploy']],
                      }),
                      last_used_at: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      created_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) },
          },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentUuid: Schema.String.check(Schema.isUUID()),
          keyUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            display_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'New display name for the key. Must be unique within the environment.',
                jsonSchemaExamples: ['provisioned-ci'],
              }),
            ),
            scopes: Schema.optionalKey(
              Schema.Array(Schema.String)
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
                  jsonSchemaExamples: [['environment:deploy']],
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).length >= 1),
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['display_name', 'scopes'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
