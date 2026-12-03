import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.object({ data: v.array(IntegrationSchema) })),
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
            'application/json': { schema: resolver(v.object({ data: IntegrationSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'json',
      v.object({
        unique_key: v.pipe(
          v.string(),
          v.description(
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
          ),
        ),
        provider: v.pipe(v.string(), v.description('The provider unique name.')),
        display_name: v.optional(
          v.pipe(v.string(), v.description('The integration display name.')),
        ),
        forward_webhooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to forward webhooks received for this integration. Defaults to true.',
            ),
          ),
        ),
        credentials: v.optional(
          v.pipe(
            v.union([
              IntegrationCredentialsInputSchema,
              IntegrationNangoManagedCredentialsInputSchema,
            ]),
            v.description(
              'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
            ),
          ),
        ),
        integration_config: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
            ),
          ),
        ),
        custom: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
            ),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(v.object({ data: IntegrationSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'json',
      v.object({
        unique_key: v.pipe(
          v.string(),
          v.description(
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
          ),
        ),
        provider: v.pipe(v.string(), v.description('The provider unique name.')),
        display_name: v.optional(
          v.pipe(v.string(), v.description('The integration display name.')),
        ),
        forward_webhooks: v.optional(
          v.pipe(v.boolean(), v.description('Whether to forward webhooks for this integration.')),
        ),
      }),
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
            'application/json': { schema: resolver(v.object({ data: IntegrationFullSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ uniqueKey: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['webhook', 'credentials'])),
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
          content: { 'application/json': { schema: resolver(v.object({ success: v.boolean() })) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ uniqueKey: v.string() })),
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
            'application/json': { schema: resolver(v.object({ data: IntegrationSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ uniqueKey: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          unique_key: v.pipe(
            v.string(),
            v.description(
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
            ),
          ),
          display_name: v.pipe(v.string(), v.description('The integration display name.')),
          forward_webhooks: v.pipe(
            v.boolean(),
            v.description('Whether to forward webhooks received for this integration.'),
          ),
          credentials: v.pipe(
            IntegrationCredentialsInputSchema,
            v.description(
              'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
            ),
          ),
          integration_config: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
            ),
          ),
          custom: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
            ),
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
                v.object({
                  data: v.array(ListedNangoFunctionSchema),
                  pagination: v.object({
                    total: v.pipe(v.number(), v.integer()),
                    page: v.pipe(v.number(), v.integer()),
                    limit: v.pipe(v.number(), v.integer()),
                  }),
                }),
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
    validator('param', v.object({ uniqueKey: v.string() })),
    validator(
      'query',
      v.object({
        type: v.optional(v.picklist(['sync', 'on-event', 'tool'])),
        search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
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
            'application/json': { schema: resolver(v.object({ data: ListedNangoFunctionSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ uniqueKey: v.string(), name: v.string() })),
    validator('query', v.partial(v.object({ type: v.picklist(['sync', 'on-event', 'tool']) }))),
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
              schema: resolver(v.object({ data: v.object({ success: v.boolean() }) })),
            },
          },
        },
        '400': {
          description:
            'Invalid request, or the function is managed by `nango deploy` or the tools catalog.',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        code: v.picklist(['function_managed_by_deploy', 'invalid_request']),
                        message: v.string(),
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
    validator('param', v.object({ uniqueKey: v.string(), name: v.string() })),
    validator('query', v.object({ type: v.picklist(['action', 'sync', 'tool', 'function']) })),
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
                v.object({
                  type: v.pipe(
                    v.picklist(['sync', 'action', 'on-event', 'tool']),
                    v.description('The function type. `action` is deprecated.'),
                  ),
                  code: v.pipe(
                    v.string(),
                    v.description('The TypeScript source code of the function.'),
                  ),
                }),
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
    validator('param', v.object({ uniqueKey: v.string(), name: v.string() })),
    validator('query', v.partial(v.object({ type: v.picklist(['sync', 'on-event', 'tool']) }))),
    (c) => { throw new Error('Not implemented') },
  )
