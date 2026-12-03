import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateDatabaseRequestSchema,
  CreateDatabaseBranchRequestSchema,
  CreateDatabaseSnapshotRequestSchema,
  RestoreDatabaseSnapshotRequestSchema,
  DatabaseComputeSettingsRequestSchema,
  RunDatabaseMigrationsRequestSchema,
  ResetDatabaseBranchRequestSchema,
  SplitTestSetupSchema,
  SiteSetupSchema,
  SnippetSchema,
  DeployFilesSchema,
  MetadataSchema,
  AgentRunnerSetupSchema,
  BuildHookSetupSchema,
  DevServerHookSetupSchema,
} from '../components'

export const sitesHandler = new Hono()
  .get(
    '/sites',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        filter: z.enum(['all', 'owner', 'guest']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites',
    sValidator('query', z.object({ configure_dns: z.stringbool().exactOptional() })),
    sValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id', sValidator('param', z.object({ site_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/sites/:site_id', sValidator('param', z.object({ site_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sites/:site_id',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/ssl', sValidator('param', z.object({ site_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:site_id/ssl',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator(
      'query',
      z.object({
        certificate: z.string().exactOptional(),
        key: z.string().exactOptional(),
        ca_certificates: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ssl/certificates',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('query', z.object({ domain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/functions',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/forms', sValidator('param', z.object({ site_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/sites/:site_id/forms/:form_id',
    sValidator('param', z.object({ site_id: z.string(), form_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/submissions',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/files', sValidator('param', z.object({ site_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/sites/:site_id/assets', sValidator('param', z.object({ site_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:site_id/assets',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string(),
        size: z.coerce.bigint().pipe(z.int64()),
        content_type: z.string(),
        visibility: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets/:asset_id',
    sValidator('param', z.object({ site_id: z.string(), asset_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/assets/:asset_id',
    sValidator('param', z.object({ site_id: z.string(), asset_id: z.string() })),
    sValidator('query', z.object({ state: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/assets/:asset_id',
    sValidator('param', z.object({ site_id: z.string(), asset_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets/:asset_id/public_signature',
    sValidator('param', z.object({ site_id: z.string(), asset_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/files/:file_path',
    sValidator('param', z.object({ site_id: z.string(), file_path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/snippets',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/snippets',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator('param', z.object({ site_id: z.string(), snippet_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator('param', z.object({ site_id: z.string(), snippet_id: z.string() })),
    sValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator('param', z.object({ site_id: z.string(), snippet_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/metadata',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/metadata',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', MetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/build_hooks',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/build_hooks',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', BuildHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/build_hooks/:id',
    sValidator('param', z.object({ site_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/build_hooks/:id',
    sValidator('param', z.object({ site_id: z.string(), id: z.string() })),
    sValidator('json', BuildHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/build_hooks/:id',
    sValidator('param', z.object({ site_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator(
      'query',
      z.object({
        'deploy-previews': z.stringbool().exactOptional(),
        production: z.stringbool().exactOptional(),
        state: z
          .enum([
            'new',
            'pending_review',
            'accepted',
            'rejected',
            'enqueued',
            'building',
            'uploading',
            'uploaded',
            'preparing',
            'prepared',
            'processing',
            'processed',
            'ready',
            'error',
            'retrying',
          ])
          .exactOptional(),
        branch: z.string().exactOptional(),
        'latest-published': z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/deploys',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator(
      'query',
      z.object({
        'deploy-previews': z.stringbool().exactOptional(),
        production: z.stringbool().exactOptional(),
        state: z
          .enum([
            'new',
            'pending_review',
            'accepted',
            'rejected',
            'enqueued',
            'building',
            'uploading',
            'uploaded',
            'preparing',
            'prepared',
            'processing',
            'processed',
            'ready',
            'error',
            'retrying',
          ])
          .exactOptional(),
        branch: z.string().exactOptional(),
        'latest-published': z.stringbool().exactOptional(),
        title: z.string().exactOptional(),
      }),
    ),
    sValidator('json', DeployFilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator('param', z.object({ site_id: z.string(), deploy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator('param', z.object({ site_id: z.string(), deploy_id: z.string() })),
    sValidator('query', z.object({ commit_ref: z.string().exactOptional() })),
    sValidator('json', DeployFilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator('param', z.object({ deploy_id: z.string(), site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/deploys/:deploy_id/restore',
    sValidator('param', z.object({ site_id: z.string(), deploy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/builds',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/builds',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator(
      'query',
      z.object({
        branch: z.string().exactOptional(),
        clear_cache: z.stringbool().exactOptional(),
        commit_sha: z.string().exactOptional(),
        draft: z.stringbool().exactOptional(),
        image: z.string().exactOptional(),
        review_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        template_id: z.string().exactOptional(),
        title: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        zip: z
          .file()
          .meta({
            description:
              "A zip file containing the site files to build.\nOnly used with Content-Type 'multipart/form-data'.\nAlternatively, set Content-Type to 'application/zip' and send the zip as the raw request body (no 'zip' parameter needed).\n",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deployed-branches',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/unlink_repo',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/sites/:site_id/enable', sValidator('param', z.object({ site_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:site_id/disable',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('query', z.object({ reason: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/dns', sValidator('param', z.object({ site_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/sites/:site_id/dns', sValidator('param', z.object({ site_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:site_id/rollback',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/agent_runners',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', AgentRunnerSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/service-instances',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/services/:addon/instances',
    sValidator('param', z.object({ site_id: z.string(), addon: z.string() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator(
      'param',
      z.object({ site_id: z.string(), addon: z.string(), instance_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator(
      'param',
      z.object({ site_id: z.string(), addon: z.string(), instance_id: z.string() }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator(
      'param',
      z.object({ site_id: z.string(), addon: z.string(), instance_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/identity/:identity_id/users/:user_id',
    sValidator(
      'param',
      z.object({ site_id: z.string(), identity_id: z.string(), user_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/identity/:identity_id/users/lookup',
    sValidator('param', z.object({ site_id: z.string(), identity_id: z.string() })),
    sValidator('json', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', SplitTestSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits/:split_test_id',
    sValidator('param', z.object({ site_id: z.string(), split_test_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/traffic_splits/:split_test_id',
    sValidator('param', z.object({ site_id: z.string(), split_test_id: z.string() })),
    sValidator('json', SplitTestSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/publish',
    sValidator('param', z.object({ site_id: z.string(), split_test_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/unpublish',
    sValidator('param', z.object({ site_id: z.string(), split_test_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_servers',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('query', z.object({ branch: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_servers',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('query', z.object({ branch: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers/:dev_server_id',
    sValidator('param', z.object({ site_id: z.string(), dev_server_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_servers/:dev_server_id/state',
    sValidator('param', z.object({ site_id: z.string(), dev_server_id: z.string() })),
    sValidator(
      'json',
      z.object({
        state: z.enum(['starting', 'live', 'error', 'done']),
        task_id: z.string().exactOptional(),
        error: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_server_hooks',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_server_hooks',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', DevServerHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator('param', z.object({ site_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator('param', z.object({ site_id: z.string(), id: z.string() })),
    sValidator('json', DevServerHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator('param', z.object({ site_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ai-gateway/token',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator(
      'query',
      z.object({ role: z.enum(['netlifydb_owner', 'netlifydb_readonly']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', CreateDatabaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/branch',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', CreateDatabaseBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branches',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branch/:branch_id',
    sValidator('param', z.object({ site_id: z.string(), branch_id: z.string() })),
    sValidator(
      'query',
      z.object({ role: z.enum(['netlifydb_owner', 'netlifydb_readonly']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/branch/:branch_id',
    sValidator('param', z.object({ site_id: z.string(), branch_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/branch/:branch_id/reset',
    sValidator('param', z.object({ site_id: z.string(), branch_id: z.string() })),
    sValidator(
      'query',
      z.object({
        force: z.stringbool().exactOptional(),
        role: z.enum(['netlifydb_owner', 'netlifydb_readonly']).exactOptional(),
      }),
    ),
    sValidator('json', ResetDatabaseBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/branch/:branch_id/compute/settings',
    sValidator('param', z.object({ site_id: z.string(), branch_id: z.string() })),
    sValidator('json', DatabaseComputeSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', DatabaseComputeSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('query', z.object({ branch: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations/:name',
    sValidator('param', z.object({ site_id: z.string(), name: z.string() })),
    sValidator('query', z.object({ branch: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/migrations/:deploy_id',
    sValidator('param', z.object({ site_id: z.string(), deploy_id: z.string() })),
    sValidator('json', RunDatabaseMigrationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', CreateDatabaseSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/snapshots',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/snapshot/:snapshot_id',
    sValidator('param', z.object({ site_id: z.string(), snapshot_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot/:snapshot_id/restore',
    sValidator('param', z.object({ site_id: z.string(), snapshot_id: z.string() })),
    sValidator('json', RestoreDatabaseSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
