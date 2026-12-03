import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ data: type(IntegrationSchema).array() })),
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
          content: { 'application/json': { schema: resolver(type({ data: IntegrationSchema })) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'json',
      type({
        unique_key: type('string').describe(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
        provider: type('string').describe('The provider unique name.'),
        'display_name?': type('string').describe('The integration display name.'),
        'forward_webhooks?': type('boolean').describe(
          'Whether to forward webhooks received for this integration. Defaults to true.',
        ),
        'credentials?': type(IntegrationCredentialsInputSchema)
          .or(IntegrationNangoManagedCredentialsInputSchema)
          .describe(
            'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
          ),
        'integration_config?': type({ '[string]': 'string' }).describe(
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
        ),
        'custom?': type({ '[string]': 'string' }).describe(
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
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
          content: { 'application/json': { schema: resolver(type({ data: IntegrationSchema })) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'json',
      type({
        unique_key: type('string').describe(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
        provider: type('string').describe('The provider unique name.'),
        'display_name?': type('string').describe('The integration display name.'),
        'forward_webhooks?': type('boolean').describe(
          'Whether to forward webhooks for this integration.',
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
            'application/json': { schema: resolver(type({ data: IntegrationFullSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ uniqueKey: 'string' })),
    validator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'webhook' | 'credentials'").array(),
        ),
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
          content: { 'application/json': { schema: resolver(type({ success: 'boolean' })) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ uniqueKey: 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ data: IntegrationSchema })) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ uniqueKey: 'string' })),
    validator(
      'json',
      type({
        'unique_key?': type('string').describe(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
        'display_name?': type('string').describe('The integration display name.'),
        'forward_webhooks?': type('boolean').describe(
          'Whether to forward webhooks received for this integration.',
        ),
        'credentials?': IntegrationCredentialsInputSchema.describe(
          'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
        ),
        'integration_config?': type({ '[string]': 'string' }).describe(
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
        ),
        'custom?': type({ '[string]': 'string' }).describe(
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
        ),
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
                type({
                  data: type(ListedNangoFunctionSchema).array(),
                  pagination: type({
                    total: 'number.integer',
                    page: 'number.integer',
                    limit: 'number.integer',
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
    validator('param', type({ uniqueKey: 'string' })),
    validator(
      'query',
      type({
        'type?': "'sync' | 'on-event' | 'tool'",
        'search?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
            'application/json': { schema: resolver(type({ data: ListedNangoFunctionSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ uniqueKey: 'string', name: 'string' })),
    validator('query', type({ 'type?': "'sync' | 'on-event' | 'tool'" })),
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
            'application/json': { schema: resolver(type({ data: type({ success: 'boolean' }) })) },
          },
        },
        '400': {
          description:
            'Invalid request, or the function is managed by `nango deploy` or the tools catalog.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type({
                    'code?': "'function_managed_by_deploy' | 'invalid_request'",
                    'message?': 'string',
                  }),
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
    validator('param', type({ uniqueKey: 'string', name: 'string' })),
    validator('query', type({ type: "'action' | 'sync' | 'tool' | 'function'" })),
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
                type({
                  type: type("'sync' | 'action' | 'on-event' | 'tool'").describe(
                    'The function type. `action` is deprecated.',
                  ),
                  code: type('string').describe('The TypeScript source code of the function.'),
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
    validator('param', type({ uniqueKey: 'string', name: 'string' })),
    validator('query', type({ 'type?': "'sync' | 'on-event' | 'tool'" })),
    (c) => { throw new Error('Not implemented') },
  )
