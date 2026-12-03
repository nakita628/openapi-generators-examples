import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          status: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
          order: v.string(),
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
      v.partial(
        v.object({
          disabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    validator('param', v.object({ runner_id: v.string() })),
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
    validator('param', v.object({ runner_id: v.string() })),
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
    validator('param', v.object({ runner_id: v.string() })),
    validator('json', EditActionRunnerOptionSchema),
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
      v.partial(
        v.object({
          event: v.string(),
          branch: v.string(),
          status: v.string(),
          actor: v.string(),
          head_sha: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
    validator('param', v.object({ variablename: v.string() })),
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
    validator('param', v.object({ variablename: v.string() })),
    validator('json', UpdateVariableOptionSchema),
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
    validator('param', v.object({ variablename: v.string() })),
    validator('json', CreateVariableOptionSchema),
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
    validator('param', v.object({ variablename: v.string() })),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
    validator('param', v.object({ task: v.string() })),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
      v.partial(
        v.object({
          q: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        type: v.optional(v.picklist(['system', 'default', 'all']), 'system'),
      }),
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
    validator('json', CreateHookOptionSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', EditHookOptionSchema),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: v.picklist([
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
          q: v.string(),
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
      v.partial(
        v.object({
          source_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          login_name: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
          order: v.string(),
          q: v.string(),
          visibility: v.string(),
          is_active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          is_admin: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          is_restricted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          is_2fa_enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          is_prohibit_login: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    validator('json', CreateUserOptionSchema),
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
    validator('param', v.object({ username: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          purge: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    validator('param', v.object({ username: v.string() })),
    validator('json', EditUserOptionSchema),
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
    validator('param', v.object({ username: v.string() })),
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
    validator('param', v.object({ username: v.string() })),
    validator('json', UserBadgeOptionSchema),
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
    validator('param', v.object({ username: v.string() })),
    validator('json', UserBadgeOptionSchema),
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
    validator('param', v.object({ username: v.string() })),
    validator('json', CreateKeyOptionSchema),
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
      v.object({
        username: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
    validator('param', v.object({ username: v.string() })),
    validator('json', CreateOrgOptionSchema),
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
    validator('param', v.object({ username: v.string() })),
    validator('json', RenameUserOptionSchema),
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
    validator('param', v.object({ username: v.string() })),
    validator('json', CreateRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
