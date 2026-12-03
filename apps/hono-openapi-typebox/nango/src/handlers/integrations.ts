import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(Type.Object({ data: Type.Array(IntegrationSchema) })),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ data: IntegrationSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          unique_key: Type.String({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
          provider: Type.String({ description: 'The provider unique name.' }),
          display_name: Type.Optional(
            Type.String({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Type.Optional(
            Type.Boolean({
              description:
                'Whether to forward webhooks received for this integration. Defaults to true.',
            }),
          ),
          credentials: Type.Optional(
            Type.Union(
              [IntegrationCredentialsInputSchema, IntegrationNangoManagedCredentialsInputSchema],
              {
                description:
                  'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
              },
            ),
          ),
          integration_config: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
            }),
          ),
          custom: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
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
              schema: resolver(toStandardSchemaV1(Type.Object({ data: IntegrationSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          unique_key: Type.String({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
          provider: Type.String({ description: 'The provider unique name.' }),
          display_name: Type.Optional(
            Type.String({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Type.Optional(
            Type.Boolean({ description: 'Whether to forward webhooks for this integration.' }),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ data: IntegrationFullSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uniqueKey: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(
            Type.Array(Type.Union([Type.Literal('webhook'), Type.Literal('credentials')])),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ success: Type.Boolean() }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uniqueKey: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ data: IntegrationSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uniqueKey: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          unique_key: Type.Optional(
            Type.String({
              description:
                'A unique integration ID, which you will use in the other API calls to reference this integration.',
            }),
          ),
          display_name: Type.Optional(
            Type.String({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Type.Optional(
            Type.Boolean({
              description: 'Whether to forward webhooks received for this integration.',
            }),
          ),
          credentials: Type.Optional(IntegrationCredentialsInputSchema),
          integration_config: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
            }),
          ),
          custom: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Array(ListedNangoFunctionSchema),
                    pagination: Type.Object({
                      total: Type.Integer(),
                      page: Type.Integer(),
                      limit: Type.Integer(),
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
    validator('param', toStandardSchemaV1(Type.Object({ uniqueKey: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('sync'), Type.Literal('on-event'), Type.Literal('tool')]),
          ),
          search: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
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
                toStandardSchemaV1(Type.Object({ data: ListedNangoFunctionSchema })),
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
      toStandardSchemaV1(Type.Object({ uniqueKey: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('sync'), Type.Literal('on-event'), Type.Literal('tool')]),
          ),
        }),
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
                toStandardSchemaV1(Type.Object({ data: Type.Object({ success: Type.Boolean() }) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        code: Type.Optional(
                          Type.Union([
                            Type.Literal('function_managed_by_deploy'),
                            Type.Literal('invalid_request'),
                          ]),
                        ),
                        message: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ uniqueKey: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([
            Type.Literal('action'),
            Type.Literal('sync'),
            Type.Literal('tool'),
            Type.Literal('function'),
          ]),
        }),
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
                toStandardSchemaV1(
                  Type.Object({
                    type: Type.Union(
                      [
                        Type.Literal('sync'),
                        Type.Literal('action'),
                        Type.Literal('on-event'),
                        Type.Literal('tool'),
                      ],
                      { description: 'The function type. `action` is deprecated.' },
                    ),
                    code: Type.String({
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
      toStandardSchemaV1(Type.Object({ uniqueKey: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('sync'), Type.Literal('on-event'), Type.Literal('tool')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
