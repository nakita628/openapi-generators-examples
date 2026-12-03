import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        status: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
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
    validator('query', z.object({ disabled: z.stringbool().exactOptional() })),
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
    validator('param', z.object({ runner_id: z.string() })),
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
    validator('param', z.object({ runner_id: z.string() })),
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
    validator('param', z.object({ runner_id: z.string() })),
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
      z.object({
        event: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        status: z.string().exactOptional(),
        actor: z.string().exactOptional(),
        head_sha: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ variablename: z.string() })),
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
    validator('param', z.object({ variablename: z.string() })),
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
    validator('param', z.object({ variablename: z.string() })),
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
    validator('param', z.object({ variablename: z.string() })),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ task: z.string() })),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
      z.object({
        q: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.enum(['system', 'default', 'all']).default('system').exactOptional(),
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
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
      z.object({
        source_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        login_name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
        q: z.string().exactOptional(),
        visibility: z.string().exactOptional(),
        is_active: z.stringbool().exactOptional(),
        is_admin: z.stringbool().exactOptional(),
        is_restricted: z.stringbool().exactOptional(),
        is_2fa_enabled: z.stringbool().exactOptional(),
        is_prohibit_login: z.stringbool().exactOptional(),
      }),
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
    validator('param', z.object({ username: z.string() })),
    validator('query', z.object({ purge: z.stringbool().exactOptional() })),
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
    validator('param', z.object({ username: z.string() })),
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
    validator('param', z.object({ username: z.string() })),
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
    validator('param', z.object({ username: z.string() })),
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
    validator('param', z.object({ username: z.string() })),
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
    validator('param', z.object({ username: z.string() })),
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
    validator('param', z.object({ username: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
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
    validator('param', z.object({ username: z.string() })),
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
    validator('param', z.object({ username: z.string() })),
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
    validator('param', z.object({ username: z.string() })),
    validator('json', CreateRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
