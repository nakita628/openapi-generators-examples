import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateHookOptionSchema,
  CreateKeyOptionSchema,
  CreateOrgOptionSchema,
  CreateRepoOptionSchema,
  CreateUserOptionSchema,
  CreateVariableOptionSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditUserOptionSchema,
  RenameUserOptionSchema,
  UpdateVariableOptionSchema,
  UserBadgeOptionSchema,
  ActionVariableResponse,
  BadgeListResponse,
  CronListResponse,
  EmailListResponse,
  HookResponse,
  HookListResponse,
  OrganizationResponse,
  OrganizationListResponse,
  PackageListResponse,
  PublicKeyResponse,
  RegistrationTokenResponse,
  RepositoryResponse,
  RunnerResponse,
  RunnerListResponse,
  UserResponse,
  UserListResponse,
  VariableListResponse,
  WorkflowJobsListResponse,
  WorkflowRunsListResponse,
  EmptyResponse,
  ErrorResponse,
} from '../components'

export const adminHandler = new Hono()
  .get(
    '/admin/actions/jobs',
    describeRoute({
      operationId: 'listAdminWorkflowJobs',
      responses: { '200': WorkflowJobsListResponse, default: ErrorResponse },
      summary: 'Lists all jobs',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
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
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/runners',
    describeRoute({
      operationId: 'getAdminRunners',
      responses: { '200': RunnerListResponse, default: ErrorResponse },
      summary: 'Get all runners',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disabled: Schema.optionalKey(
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
  .post(
    '/admin/actions/runners/registration-token',
    describeRoute({
      operationId: 'adminCreateRunnerRegistrationToken',
      responses: { '200': RegistrationTokenResponse },
      summary: 'Get a global actions runner registration token',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/runners/:runner_id',
    describeRoute({
      operationId: 'getAdminRunner',
      responses: { '200': RunnerResponse, default: ErrorResponse },
      summary: 'Get a global runner',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ runner_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/actions/runners/:runner_id',
    describeRoute({
      operationId: 'deleteAdminRunner',
      responses: { '204': { description: 'runner has been deleted' }, default: ErrorResponse },
      summary: 'Delete a global runner',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ runner_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/actions/runners/:runner_id',
    describeRoute({
      operationId: 'updateAdminRunner',
      responses: { '200': RunnerResponse, default: ErrorResponse },
      summary: 'Update a global runner',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ runner_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EditActionRunnerOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/runs',
    describeRoute({
      operationId: 'listAdminWorkflowRuns',
      responses: { '200': WorkflowRunsListResponse, default: ErrorResponse },
      summary: 'Lists all runs',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          actor: Schema.optionalKey(Schema.String),
          head_sha: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/variables',
    describeRoute({
      operationId: 'getAdminVariablesList',
      responses: { '200': VariableListResponse, default: ErrorResponse },
      summary: 'Get the instance-level variables list',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/variables/:variablename',
    describeRoute({
      operationId: 'getAdminVariable',
      responses: { '200': ActionVariableResponse, default: ErrorResponse },
      summary: 'Get an instance-level variable',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/actions/variables/:variablename',
    describeRoute({
      operationId: 'updateAdminVariable',
      responses: {
        '204': { description: 'response when updating an instance-level variable' },
        default: ErrorResponse,
      },
      summary: 'Update an instance-level variable',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/actions/variables/:variablename',
    describeRoute({
      operationId: 'createAdminVariable',
      responses: {
        '201': { description: 'successfully created the instance-level variable' },
        default: ErrorResponse,
      },
      summary: 'Create an instance-level variable',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/actions/variables/:variablename',
    describeRoute({
      operationId: 'deleteAdminVariable',
      responses: {
        '204': { description: 'response when deleting an instance-level variable' },
        default: ErrorResponse,
      },
      summary: 'Delete an instance-level variable',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/cron',
    describeRoute({
      operationId: 'adminCronList',
      responses: { '200': CronListResponse, default: ErrorResponse },
      summary: 'List cron tasks',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/cron/:task',
    describeRoute({
      operationId: 'adminCronRun',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Run cron task',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ task: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/emails',
    describeRoute({
      operationId: 'adminGetAllEmails',
      responses: { '200': EmailListResponse, default: ErrorResponse },
      summary: 'List all emails',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/emails/search',
    describeRoute({
      operationId: 'adminSearchEmails',
      responses: { '200': EmailListResponse, default: ErrorResponse },
      summary: 'Search all emails',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/hooks',
    describeRoute({
      operationId: 'adminListHooks',
      responses: { '200': HookListResponse },
      summary: "List system's webhooks",
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          type: Schema.Literals(['system', 'default', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('system')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/hooks',
    describeRoute({
      operationId: 'adminCreateHook',
      responses: { '201': HookResponse },
      summary: 'Create a hook',
      tags: ['admin'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateHookOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/hooks/:id',
    describeRoute({
      operationId: 'adminGetHook',
      responses: { '200': HookResponse },
      summary: 'Get a hook',
      tags: ['admin'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/hooks/:id',
    describeRoute({
      operationId: 'adminDeleteHook',
      responses: { '204': EmptyResponse },
      summary: 'Delete a hook',
      tags: ['admin'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/hooks/:id',
    describeRoute({
      operationId: 'adminEditHook',
      responses: { '200': HookResponse },
      summary: 'Update a hook',
      tags: ['admin'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditHookOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/orgs',
    describeRoute({
      operationId: 'adminGetAllOrgs',
      responses: { '200': OrganizationListResponse, default: ErrorResponse },
      summary: 'List all organizations',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/packages',
    describeRoute({
      operationId: 'adminListPackages',
      responses: { '200': PackageListResponse, default: ErrorResponse },
      summary: 'List all packages',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          type: Schema.optionalKey(
            Schema.Literals([
              'alpine',
              'arch',
              'cargo',
              'chef',
              'composer',
              'conan',
              'conda',
              'container',
              'cran',
              'debian',
              'generic',
              'go',
              'helm',
              'maven',
              'npm',
              'nuget',
              'pub',
              'pypi',
              'rpm',
              'rubygems',
              'swift',
              'terraform',
              'terraform-module',
              'vagrant',
            ]),
          ),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    describeRoute({
      operationId: 'adminSearchUsers',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: 'Search users according filter conditions',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          login_name: Schema.optionalKey(Schema.String),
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
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          visibility: Schema.optionalKey(Schema.String),
          is_active: Schema.optionalKey(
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
          is_admin: Schema.optionalKey(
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
          is_restricted: Schema.optionalKey(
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
          is_2fa_enabled: Schema.optionalKey(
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
          is_prohibit_login: Schema.optionalKey(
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
  .post(
    '/admin/users',
    describeRoute({
      operationId: 'adminCreateUser',
      responses: { '201': UserResponse, default: ErrorResponse },
      summary: 'Create a user',
      tags: ['admin'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateUserOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:username',
    describeRoute({
      operationId: 'adminDeleteUser',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a user',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          purge: Schema.optionalKey(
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
  .patch(
    '/admin/users/:username',
    describeRoute({
      operationId: 'adminEditUser',
      responses: { '200': UserResponse, default: ErrorResponse },
      summary: 'Edit an existing user',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EditUserOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:username/badges',
    describeRoute({
      operationId: 'adminListUserBadges',
      responses: { '200': BadgeListResponse, default: ErrorResponse },
      summary: "List a user's badges",
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/badges',
    describeRoute({
      operationId: 'adminAddUserBadges',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Add a badge to a user',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UserBadgeOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:username/badges',
    describeRoute({
      operationId: 'adminDeleteUserBadges',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove a badge from a user',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UserBadgeOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/keys',
    describeRoute({
      operationId: 'adminCreatePublicKey',
      responses: { '201': PublicKeyResponse, default: ErrorResponse },
      summary: 'Add a public key on behalf of a user',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateKeyOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:username/keys/:id',
    describeRoute({
      operationId: 'adminDeleteUserPublicKey',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Delete a user's public key",
      tags: ['admin'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/orgs',
    describeRoute({
      operationId: 'adminCreateOrg',
      responses: { '201': OrganizationResponse, default: ErrorResponse },
      summary: 'Create an organization',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateOrgOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/rename',
    describeRoute({
      operationId: 'adminRenameUser',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Rename a user',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(RenameUserOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/repos',
    describeRoute({
      operationId: 'adminCreateRepo',
      responses: { '201': RepositoryResponse, default: ErrorResponse },
      summary: 'Create a repository on behalf of a user',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateRepoOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
