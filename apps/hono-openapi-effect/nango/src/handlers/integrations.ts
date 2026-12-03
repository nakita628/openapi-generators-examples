import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ListedNangoFunctionSchema,
  IntegrationSchema,
  IntegrationFullSchema,
  IntegrationNangoManagedCredentialsInputSchema,
  IntegrationCredentialsInputSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ForbiddenResponse,
} from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    describeRoute({
      summary: 'List integrations',
      description: 'Returns a list of integrations',
      responses: {
        '200': {
          description: 'Successfully returned an integration',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(IntegrationSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations',
    describeRoute({
      summary: 'Create an integration',
      description: 'Create an integration',
      responses: {
        '200': {
          description: 'Successfully created an integration',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationSchema })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unique_key: Schema.String.annotate({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
          provider: Schema.String.annotate({ description: 'The provider unique name.' }),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to forward webhooks received for this integration. Defaults to true.',
            }),
          ),
          credentials: Schema.optionalKey(
            Schema.Union([
              IntegrationCredentialsInputSchema,
              IntegrationNangoManagedCredentialsInputSchema,
            ]).annotate({
              description:
                'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
            }),
          ),
          integration_config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
            }),
          ),
          custom: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/quickstart',
    describeRoute({
      summary: 'Create a quickstart integration',
      deprecated: true,
      description:
        'Deprecated: use `POST /integrations` with `credentials: { "type": "NANGO_MANAGED" }` instead. Creates an integration that uses a Nango-managed OAuth app for providers that require a developer app. Returns a 400 error if no Nango-managed app is configured for the provider.\n',
      responses: {
        '200': {
          description: 'Successfully created an integration',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationSchema })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unique_key: Schema.String.annotate({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
          provider: Schema.String.annotate({ description: 'The provider unique name.' }),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to forward webhooks for this integration.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey',
    describeRoute({
      summary: 'Get an integration',
      description: 'Returns a specific integration',
      responses: {
        '200': {
          description: 'Successfully returned an integration',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationFullSchema })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['webhook', 'credentials']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:uniqueKey',
    describeRoute({
      summary: 'Delete an integration',
      description: 'Deletes a specific integration.',
      responses: {
        '200': {
          description: 'Successfully deleted an integration',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/:uniqueKey',
    describeRoute({
      summary: 'Edit an integration',
      description: 'Edit an integration',
      responses: {
        '200': {
          description: 'Successfully updated an integration',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: IntegrationSchema })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unique_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique integration ID, which you will use in the other API calls to reference this integration.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to forward webhooks received for this integration.',
            }),
          ),
          credentials: Schema.optionalKey(
            IntegrationCredentialsInputSchema.annotate({
              description:
                'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
            }),
          ),
          integration_config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
            }),
          ),
          custom: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions',
    describeRoute({
      summary: 'List functions',
      description:
        'Returns the functions available to an integration, including Nango catalog tools when available. Requires an API key with the `environment:functions:list` scope.',
      responses: {
        '200': {
          description: "Successfully returned the integration's functions",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(ListedNangoFunctionSchema),
                    pagination: Schema.Struct({
                      total: Schema.Number.check(Schema.isInt()),
                      page: Schema.Number.check(Schema.isInt()),
                      limit: Schema.Number.check(Schema.isInt()),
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
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name',
    describeRoute({
      summary: 'Get a function',
      description:
        'Returns a single function available to an integration, including HTTP-triggered tools and Nango catalog tools. Use the type filter to select a function type. Requires an API key with the `environment:functions:read` scope.',
      responses: {
        '200': {
          description: 'Successfully returned the function',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: ListedNangoFunctionSchema })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String, name: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:uniqueKey/functions/:name',
    describeRoute({
      summary: 'Delete a function',
      description:
        'Deletes a deployed function and enqueues its async teardown. Supports standalone native functions, tools, syncs, and deprecated actions. Functions managed by `nango deploy` (repo source) and catalog functions cannot be deleted through this endpoint. Requires an API key with the `environment:functions:delete` scope.',
      responses: {
        '200': {
          description: 'Function deletion accepted',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.Struct({ success: Schema.Boolean }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request, or the function is managed by `nango deploy` or the tools catalog.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(
                          Schema.Literals(['function_managed_by_deploy', 'invalid_request']),
                        ),
                        message: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String, name: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literals(['action', 'sync', 'tool', 'function']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name/code',
    describeRoute({
      summary: "Get a function's source code",
      description:
        'Returns the TypeScript source code of a function for a given integration. Requires an API key with the `environment:functions:read` scope.',
      responses: {
        '200': {
          description: 'Successfully returned the function source code',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    type: Schema.Literals(['sync', 'action', 'on-event', 'tool']).annotate({
                      description: 'The function type. `action` is deprecated.',
                    }),
                    code: Schema.String.annotate({
                      description: 'The TypeScript source code of the function.',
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
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String, name: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
