import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.object({ data: z.array(IntegrationSchema) })),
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
            'application/json': { schema: resolver(z.object({ data: IntegrationSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'json',
      z.object({
        unique_key: z
          .string()
          .meta({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
        provider: z.string().meta({ description: 'The provider unique name.' }),
        display_name: z
          .string()
          .meta({ description: 'The integration display name.' })
          .exactOptional(),
        forward_webhooks: z
          .boolean()
          .meta({
            description:
              'Whether to forward webhooks received for this integration. Defaults to true.',
          })
          .exactOptional(),
        credentials: z
          .xor([IntegrationCredentialsInputSchema, IntegrationNangoManagedCredentialsInputSchema])
          .meta({
            description:
              'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
          })
          .exactOptional(),
        integration_config: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
          })
          .exactOptional(),
        custom: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
          })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({ data: IntegrationSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'json',
      z.object({
        unique_key: z
          .string()
          .meta({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
        provider: z.string().meta({ description: 'The provider unique name.' }),
        display_name: z
          .string()
          .meta({ description: 'The integration display name.' })
          .exactOptional(),
        forward_webhooks: z
          .boolean()
          .meta({ description: 'Whether to forward webhooks for this integration.' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({ data: IntegrationFullSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ uniqueKey: z.string() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['webhook', 'credentials'])),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.object({ success: z.boolean() })) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ uniqueKey: z.string() })),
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
            'application/json': { schema: resolver(z.object({ data: IntegrationSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ uniqueKey: z.string() })),
    validator(
      'json',
      z.object({
        unique_key: z
          .string()
          .meta({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          })
          .exactOptional(),
        display_name: z
          .string()
          .meta({ description: 'The integration display name.' })
          .exactOptional(),
        forward_webhooks: z
          .boolean()
          .meta({ description: 'Whether to forward webhooks received for this integration.' })
          .exactOptional(),
        credentials: IntegrationCredentialsInputSchema.meta({
          description:
            'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
        }).exactOptional(),
        integration_config: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
          })
          .exactOptional(),
        custom: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
          })
          .exactOptional(),
      }),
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
                z.object({
                  data: z.array(ListedNangoFunctionSchema),
                  pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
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
    validator('param', z.object({ uniqueKey: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['sync', 'on-event', 'tool']).exactOptional(),
        search: z.string().min(1).max(255).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({ data: ListedNangoFunctionSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ uniqueKey: z.string(), name: z.string() })),
    validator('query', z.object({ type: z.enum(['sync', 'on-event', 'tool']).exactOptional() })),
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
              schema: resolver(z.object({ data: z.object({ success: z.boolean() }) })),
            },
          },
        },
        '400': {
          description:
            'Invalid request, or the function is managed by `nango deploy` or the tools catalog.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .object({
                      code: z
                        .enum(['function_managed_by_deploy', 'invalid_request'])
                        .exactOptional(),
                      message: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ uniqueKey: z.string(), name: z.string() })),
    validator('query', z.object({ type: z.enum(['action', 'sync', 'tool', 'function']) })),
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
                z.object({
                  type: z
                    .enum(['sync', 'action', 'on-event', 'tool'])
                    .meta({ description: 'The function type. `action` is deprecated.' }),
                  code: z
                    .string()
                    .meta({ description: 'The TypeScript source code of the function.' }),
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
    validator('param', z.object({ uniqueKey: z.string(), name: z.string() })),
    validator('query', z.object({ type: z.enum(['sync', 'on-event', 'tool']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
