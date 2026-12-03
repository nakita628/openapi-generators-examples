import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateHookOptionSchema,
  CreateLabelOptionSchema,
  CreateOrUpdateSecretOptionSchema,
  CreateOrgOptionSchema,
  CreateProjectColumnOptionSchema,
  CreateProjectOptionSchema,
  CreateProjectWorkflowOptionSchema,
  CreateRepoOptionSchema,
  CreateTeamOptionSchema,
  CreateVariableOptionSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditLabelOptionSchema,
  EditOrgOptionSchema,
  EditProjectColumnOptionSchema,
  EditProjectOptionSchema,
  EditProjectWorkflowOptionSchema,
  MoveProjectColumnsOptionSchema,
  MoveProjectIssueOptionSchema,
  RenameOrgOptionSchema,
  UpdateUserAvatarOptionSchema,
  UpdateVariableOptionSchema,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs',
    sValidator(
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
  .post('/orgs', sValidator('json', CreateOrgOptionSchema), (c) => { throw new Error('Not implemented') })
  .get('/orgs/:org', sValidator('param', z.object({ org: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/orgs/:org', sValidator('param', z.object({ org: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/orgs/:org',
    sValidator('param', z.object({ org: z.string() })),
    sValidator('json', EditOrgOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/jobs',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runners',
    sValidator('param', z.object({ org: z.string() })),
    sValidator('query', z.object({ disabled: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/actions/runners/registration-token',
    sValidator('param', z.object({ org: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runners/:runner_id',
    sValidator('param', z.object({ org: z.string(), runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/runners/:runner_id',
    sValidator('param', z.object({ org: z.string(), runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/actions/runners/:runner_id',
    sValidator('param', z.object({ org: z.string(), runner_id: z.string() })),
    sValidator('json', EditActionRunnerOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runs',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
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
    '/orgs/:org/actions/secrets',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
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
  .put(
    '/orgs/:org/actions/secrets/:secretname',
    sValidator('param', z.object({ org: z.string(), secretname: z.string() })),
    sValidator('json', CreateOrUpdateSecretOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/secrets/:secretname',
    sValidator('param', z.object({ org: z.string(), secretname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/variables',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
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
    '/orgs/:org/actions/variables/:variablename',
    sValidator('param', z.object({ org: z.string(), variablename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/actions/variables/:variablename',
    sValidator('param', z.object({ org: z.string(), variablename: z.string() })),
    sValidator('json', UpdateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/actions/variables/:variablename',
    sValidator('param', z.object({ org: z.string(), variablename: z.string() })),
    sValidator('json', CreateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/variables/:variablename',
    sValidator('param', z.object({ org: z.string(), variablename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/activities/feeds',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
      'query',
      z.object({
        date: z.iso.date().exactOptional(),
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
    '/orgs/:org/avatar',
    sValidator('param', z.object({ org: z.string() })),
    sValidator('json', UpdateUserAvatarOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/orgs/:org/avatar', sValidator('param', z.object({ org: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/orgs/:org/blocks',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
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
    '/orgs/:org/blocks/:username',
    sValidator('param', z.object({ org: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/blocks/:username',
    sValidator('param', z.object({ org: z.string(), username: z.string() })),
    sValidator('query', z.object({ note: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/blocks/:username',
    sValidator('param', z.object({ org: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/hooks',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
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
    '/orgs/:org/hooks',
    sValidator('param', z.object({ org: z.string() })),
    sValidator('json', CreateHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/hooks/:id',
    sValidator('param', z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/hooks/:id',
    sValidator('param', z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/hooks/:id',
    sValidator('param', z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', EditHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/labels',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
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
    '/orgs/:org/labels',
    sValidator('param', z.object({ org: z.string() })),
    sValidator('json', CreateLabelOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/labels/:id',
    sValidator('param', z.object({ org: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/labels/:id',
    sValidator('param', z.object({ org: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/labels/:id',
    sValidator('param', z.object({ org: z.string(), id: z.string() })),
    sValidator('json', EditLabelOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/members',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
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
    '/orgs/:org/members/:username',
    sValidator('param', z.object({ org: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/members/:username',
    sValidator('param', z.object({ org: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
      'query',
      z.object({
        state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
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
    '/orgs/:org/projects',
    sValidator('param', z.object({ org: z.string() })),
    sValidator('json', CreateProjectOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id',
    sValidator('param', z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id',
    sValidator('param', z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/projects/:id',
    sValidator('param', z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', EditProjectOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/columns',
    sValidator('param', z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    '/orgs/:org/projects/:id/columns',
    sValidator('param', z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns/move',
    sValidator('param', z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', MoveProjectColumnsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/columns/:column_id',
    sValidator(
      'param',
      z.object({
        org: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id/columns/:column_id',
    sValidator(
      'param',
      z.object({
        org: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/projects/:id/columns/:column_id',
    sValidator(
      'param',
      z.object({
        org: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EditProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns/:column_id/default',
    sValidator(
      'param',
      z.object({
        org: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/columns/:column_id/issues',
    sValidator(
      'param',
      z.object({
        org: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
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
    '/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      z.object({
        org: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
        issue_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      z.object({
        org: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
        issue_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/issues/:issue_id/move',
    sValidator(
      'param',
      z.object({
        org: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        issue_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', MoveProjectIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/workflows',
    sValidator('param', z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    '/orgs/:org/projects/:id/workflows',
    sValidator('param', z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      z.object({
        org: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        workflow_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      z.object({
        org: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        workflow_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      z.object({
        org: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        workflow_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EditProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/public_members',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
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
    '/orgs/:org/public_members/:username',
    sValidator('param', z.object({ org: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/public_members/:username',
    sValidator('param', z.object({ org: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/public_members/:username',
    sValidator('param', z.object({ org: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/rename',
    sValidator('param', z.object({ org: z.string() })),
    sValidator('json', RenameOrgOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/repos',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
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
    '/orgs/:org/repos',
    sValidator('param', z.object({ org: z.string() })),
    sValidator('json', CreateRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/orgs/:org/repos', sValidator('param', z.object({ org: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/orgs/:org/teams',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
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
    '/orgs/:org/teams',
    sValidator('param', z.object({ org: z.string() })),
    sValidator('json', CreateTeamOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/teams/search',
    sValidator('param', z.object({ org: z.string() })),
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        include_desc: z.stringbool().exactOptional(),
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
