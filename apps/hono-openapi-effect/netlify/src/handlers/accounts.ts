import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
      description:
        'Returns all environment variables for an account or site. An account corresponds to a team in the Netlify UI.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_name: Schema.optionalKey(
            Schema.Literals([
              'all',
              'dev',
              'dev-server',
              'branch-deploy',
              'deploy-preview',
              'production',
            ]),
          ),
          scope: Schema.optionalKey(
            Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
          ),
          site_id: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            key: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The existing or new name of the key, if you wish to rename it (case-sensitive)',
              }),
            ),
            scopes: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
              ).annotate({
                description:
                  'The scopes that this environment variable is set to (Pro plans and above)',
              }),
            ),
            values: Schema.optionalKey(Schema.Array(EnvVarValueSchema)),
            is_secret: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
              }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvVarSchema)) },
          },
        },
        default: ErrorResponse,
      },
      description: 'Returns an individual environment variable.',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String, key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvVarSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String, key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The existing or new name of the key, if you wish to rename it (case-sensitive)',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
            ).annotate({
              description:
                'The scopes that this environment variable is set to (Pro plans and above)',
            }),
          ),
          values: Schema.optionalKey(Schema.Array(EnvVarValueSchema)),
          is_secret: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
            }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String, key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvVarSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String, key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(
            Schema.Literals([
              'all',
              'dev',
              'dev-server',
              'branch-deploy',
              'deploy-preview',
              'production',
              'branch',
            ]).annotate({
              description:
                'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
            }),
          ),
          context_parameter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: "The environment variable's unencrypted value" }),
          ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, id: Schema.String, key: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccountTypeSchema))),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccountMembershipSchema))),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountMembershipSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AccountSetupSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountMembershipSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountMembershipSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AccountUpdateSetupSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AuditLogSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          log_type: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          per_page: Schema.optionalKey(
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
              .check(Schema.isInt32()),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AiGatewayTokenSchema)),
            },
          },
        },
        '404': { description: 'AI Gateway not available for this account' },
        default: ErrorResponse,
      },
      description: 'Returns an AI Gateway token scoped to an account',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
