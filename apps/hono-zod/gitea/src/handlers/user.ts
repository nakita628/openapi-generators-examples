import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateEmailOptionSchema,
  CreateGPGKeyOptionSchema,
  CreateHookOptionSchema,
  CreateKeyOptionSchema,
  CreateOAuth2ApplicationOptionsSchema,
  CreateOrUpdateSecretOptionSchema,
  CreateProjectColumnOptionSchema,
  CreateProjectOptionSchema,
  CreateProjectWorkflowOptionSchema,
  CreateRepoOptionSchema,
  CreateVariableOptionSchema,
  DeleteEmailOptionSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditProjectColumnOptionSchema,
  EditProjectOptionSchema,
  EditProjectWorkflowOptionSchema,
  MoveProjectColumnsOptionSchema,
  MoveProjectIssueOptionSchema,
  UpdateUserAvatarOptionSchema,
  UpdateVariableOptionSchema,
  UserSettingsOptionsSchema,
} from '../components'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/actions/jobs',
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
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/actions/runners',
    sValidator('query', z.object({ disabled: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/actions/runners/registration-token', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/actions/runners/:runner_id',
    sValidator('param', z.object({ runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/actions/runners/:runner_id',
    sValidator('param', z.object({ runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/actions/runners/:runner_id',
    sValidator('param', z.object({ runner_id: z.string() })),
    sValidator('json', EditActionRunnerOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/actions/runs',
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
  .put(
    '/user/actions/secrets/:secretname',
    sValidator('param', z.object({ secretname: z.string() })),
    sValidator('json', CreateOrUpdateSecretOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/actions/secrets/:secretname',
    sValidator('param', z.object({ secretname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/actions/variables',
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
    '/user/actions/variables/:variablename',
    sValidator('param', z.object({ variablename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/actions/variables/:variablename',
    sValidator('param', z.object({ variablename: z.string() })),
    sValidator('json', UpdateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/actions/variables/:variablename',
    sValidator('param', z.object({ variablename: z.string() })),
    sValidator('json', CreateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/actions/variables/:variablename',
    sValidator('param', z.object({ variablename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/applications/oauth2',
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
    '/user/applications/oauth2',
    sValidator('json', CreateOAuth2ApplicationOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/applications/oauth2/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/applications/oauth2/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/applications/oauth2/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateOAuth2ApplicationOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/avatar', sValidator('json', UpdateUserAvatarOptionSchema), (c) => { throw new Error('Not implemented') })
  .delete('/user/avatar', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/blocks',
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
  .get('/user/blocks/:username', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/user/blocks/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('query', z.object({ note: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/blocks/:username',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/emails', (c) => { throw new Error('Not implemented') })
  .post('/user/emails', sValidator('json', CreateEmailOptionSchema), (c) => { throw new Error('Not implemented') })
  .delete('/user/emails', sValidator('json', DeleteEmailOptionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/followers',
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
    '/user/following',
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
    '/user/following/:username',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/following/:username',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/following/:username',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/gpg_key_token', (c) => { throw new Error('Not implemented') })
  .post('/user/gpg_key_verify', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/gpg_keys',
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
  .post('/user/gpg_keys', sValidator('json', CreateGPGKeyOptionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/gpg_keys/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/gpg_keys/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/hooks',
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
  .post('/user/hooks', sValidator('json', CreateHookOptionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/hooks/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/hooks/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/hooks/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', EditHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/keys',
    sValidator(
      'query',
      z.object({
        fingerprint: z.string().exactOptional(),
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
  .post('/user/keys', sValidator('json', CreateKeyOptionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/keys/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/keys/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/orgs',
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
    '/user/projects',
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
  .post('/user/projects', sValidator('json', CreateProjectOptionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/projects/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/projects/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/projects/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', EditProjectOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/projects/:id/columns',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
    '/user/projects/:id/columns',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/projects/:id/columns/move',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', MoveProjectColumnsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/projects/:id/columns/:column_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/projects/:id/columns/:column_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/projects/:id/columns/:column_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EditProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/projects/:id/columns/:column_id/default',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/projects/:id/columns/:column_id/issues',
    sValidator(
      'param',
      z.object({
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
    '/user/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
        issue_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
        issue_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/projects/:id/issues/:issue_id/move',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        issue_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', MoveProjectIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/projects/:id/workflows',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
    '/user/projects/:id/workflows',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        workflow_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        workflow_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        workflow_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EditProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/repos',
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
  .post('/user/repos', sValidator('json', CreateRepoOptionSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/settings', (c) => { throw new Error('Not implemented') })
  .patch('/user/settings', sValidator('json', UserSettingsOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/starred',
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
    '/user/starred/:owner/:repo',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/starred/:owner/:repo',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/starred/:owner/:repo',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/stopwatches',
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
    '/user/subscriptions',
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
    '/user/teams',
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
    '/user/times',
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
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
