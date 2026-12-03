import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EnvVarSchema,
  EnvVarValueSchema,
  AccountTypeSchema,
  AccountSetupSchema,
  AccountUpdateSetupSchema,
  AccountMembershipSchema,
  AuditLogSchema,
  AiGatewayTokenSchema,
  ErrorResponse,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/env',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'getEnvVars',
      summary: 'List environment variables for a team or site',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(EnvVarSchema)) } },
        },
        default: ErrorResponse,
      },
      description:
        'Returns all environment variables for an account or site. An account corresponds to a team in the Netlify UI.',
    }),
    validator('param', v.object({ account_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          context_name: v.picklist([
            'all',
            'dev',
            'dev-server',
            'branch-deploy',
            'deploy-preview',
            'production',
          ]),
          scope: v.picklist(['builds', 'functions', 'runtime', 'post-processing']),
          site_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/env',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'createEnvVars',
      summary: 'Create environment variables',
      description:
        'Creates new environment variables. Granular scopes are available on Pro plans and above.',
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(EnvVarSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ account_id: v.string() })),
    validator('query', v.partial(v.object({ site_id: v.string() }))),
    validator(
      'json',
      v.array(
        v.partial(
          v.object({
            key: v.pipe(
              v.string(),
              v.description(
                'The existing or new name of the key, if you wish to rename it (case-sensitive)',
              ),
            ),
            scopes: v.pipe(
              v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
              v.description(
                'The scopes that this environment variable is set to (Pro plans and above)',
              ),
            ),
            values: v.array(EnvVarValueSchema),
            is_secret: v.pipe(
              v.boolean(),
              v.description(
                "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
              ),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/env/:key',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'getEnvVar',
      summary: 'Get an environment variable',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EnvVarSchema) } },
        },
        default: ErrorResponse,
      },
      description: 'Returns an individual environment variable.',
    }),
    validator('param', v.object({ account_id: v.string(), key: v.string() })),
    validator('query', v.partial(v.object({ site_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id/env/:key',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'updateEnvVar',
      summary: 'Update an environment variable',
      description:
        'Updates an existing environment variable and all of its values. Existing values will be replaced by values provided.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EnvVarSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ account_id: v.string(), key: v.string() })),
    validator('query', v.partial(v.object({ site_id: v.string() }))),
    validator(
      'json',
      v.partial(
        v.object({
          key: v.pipe(
            v.string(),
            v.description(
              'The existing or new name of the key, if you wish to rename it (case-sensitive)',
            ),
          ),
          scopes: v.pipe(
            v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
            v.description(
              'The scopes that this environment variable is set to (Pro plans and above)',
            ),
          ),
          values: v.array(EnvVarValueSchema),
          is_secret: v.pipe(
            v.boolean(),
            v.description(
              "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'deleteEnvVar',
      summary: 'Delete an environment variable',
      responses: { '204': { description: 'No Content (success)' }, default: ErrorResponse },
      description: 'Deletes an environment variable',
    }),
    validator('param', v.object({ account_id: v.string(), key: v.string() })),
    validator('query', v.partial(v.object({ site_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id/env/:key',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'setEnvVarValue',
      summary: 'Set a value on an environment variable',
      description: 'Updates or creates a new value for an existing environment variable.',
      responses: {
        '201': {
          description: 'Created (success)',
          content: { 'application/json': { schema: resolver(EnvVarSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ account_id: v.string(), key: v.string() })),
    validator('query', v.partial(v.object({ site_id: v.string() }))),
    validator(
      'json',
      v.partial(
        v.object({
          context: v.pipe(
            v.picklist([
              'all',
              'dev',
              'dev-server',
              'branch-deploy',
              'deploy-preview',
              'production',
              'branch',
            ]),
            v.description(
              'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
            ),
          ),
          context_parameter: v.pipe(
            v.string(),
            v.description(
              'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
            ),
          ),
          value: v.pipe(v.string(), v.description("The environment variable's unencrypted value")),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id/env/:key/value/:id',
    describeRoute({
      tags: ['environmentVariables'],
      operationId: 'deleteEnvVarValue',
      summary: 'Delete an environment variable value',
      responses: { '204': { description: 'No Content (success)' }, default: ErrorResponse },
      description: 'Deletes a specific environment variable value.',
    }),
    validator('param', v.object({ account_id: v.string(), id: v.string(), key: v.string() })),
    validator('query', v.partial(v.object({ site_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/types',
    describeRoute({
      operationId: 'listAccountTypesForUser',
      summary: 'List plans available for new teams',
      tags: ['accountType'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(AccountTypeSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts',
    describeRoute({
      operationId: 'listAccountsForUser',
      summary: "List the current user's teams",
      tags: ['accountMembership'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(AccountMembershipSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      operationId: 'createAccount',
      summary: 'Create a team',
      tags: ['accountMembership'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(AccountMembershipSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('json', AccountSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'getAccount',
      summary: 'Get a team',
      tags: ['accountMembership'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AccountMembershipSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'updateAccount',
      summary: 'Update a team',
      tags: ['accountMembership'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AccountMembershipSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ account_id: v.string() })),
    validator('json', AccountUpdateSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'cancelAccount',
      summary: 'Cancel a team',
      tags: ['accountMembership'],
      responses: { '204': { description: 'Not Content' }, default: ErrorResponse },
    }),
    validator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/audit',
    describeRoute({
      operationId: 'listAccountAuditEvents',
      summary: "List a team's audit log events",
      tags: ['auditLog'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(AuditLogSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ account_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          log_type: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id/ai-gateway/token',
    describeRoute({
      operationId: 'getAccountAIGatewayToken',
      summary: "Get a team's AI Gateway token",
      tags: ['aiGateway'],
      responses: {
        '200': {
          description: 'AI Gateway token for the account',
          content: { 'application/json': { schema: resolver(AiGatewayTokenSchema) } },
        },
        '404': { description: 'AI Gateway not available for this account' },
        default: ErrorResponse,
      },
      description: 'Returns an AI Gateway token scoped to an account',
    }),
    validator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
