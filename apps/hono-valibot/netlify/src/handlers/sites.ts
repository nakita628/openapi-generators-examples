import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          name: v.string(),
          filter: v.picklist(['all', 'owner', 'guest']),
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
  .post(
    '/sites',
    sValidator(
      'query',
      v.partial(
        v.object({
          configure_dns: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id', sValidator('param', v.object({ site_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/sites/:site_id', sValidator('param', v.object({ site_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sites/:site_id',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/ssl', sValidator('param', v.object({ site_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:site_id/ssl',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ certificate: v.string(), key: v.string(), ca_certificates: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ssl/certificates',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('query', v.object({ domain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/functions',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('query', v.partial(v.object({ filter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/forms', sValidator('param', v.object({ site_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/sites/:site_id/forms/:form_id',
    sValidator('param', v.object({ site_id: v.string(), form_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/submissions',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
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
  .get('/sites/:site_id/files', sValidator('param', v.object({ site_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/sites/:site_id/assets', sValidator('param', v.object({ site_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:site_id/assets',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator(
      'query',
      v.object({
        name: v.string(),
        size: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        content_type: v.string(),
        visibility: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets/:asset_id',
    sValidator('param', v.object({ site_id: v.string(), asset_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/assets/:asset_id',
    sValidator('param', v.object({ site_id: v.string(), asset_id: v.string() })),
    sValidator('query', v.object({ state: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/assets/:asset_id',
    sValidator('param', v.object({ site_id: v.string(), asset_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets/:asset_id/public_signature',
    sValidator('param', v.object({ site_id: v.string(), asset_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/files/:file_path',
    sValidator('param', v.object({ site_id: v.string(), file_path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/snippets',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/snippets',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator('param', v.object({ site_id: v.string(), snippet_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator('param', v.object({ site_id: v.string(), snippet_id: v.string() })),
    sValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator('param', v.object({ site_id: v.string(), snippet_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/metadata',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/metadata',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', MetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/build_hooks',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/build_hooks',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', BuildHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/build_hooks/:id',
    sValidator('param', v.object({ site_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/build_hooks/:id',
    sValidator('param', v.object({ site_id: v.string(), id: v.string() })),
    sValidator('json', BuildHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/build_hooks/:id',
    sValidator('param', v.object({ site_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'deploy-previews': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          production: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          state: v.picklist([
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
          ]),
          branch: v.string(),
          'latest-published': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
  .post(
    '/sites/:site_id/deploys',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'deploy-previews': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          production: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          state: v.picklist([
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
          ]),
          branch: v.string(),
          'latest-published': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          title: v.string(),
        }),
      ),
    ),
    sValidator('json', DeployFilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator('param', v.object({ site_id: v.string(), deploy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator('param', v.object({ site_id: v.string(), deploy_id: v.string() })),
    sValidator('query', v.partial(v.object({ commit_ref: v.string() }))),
    sValidator('json', DeployFilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator('param', v.object({ deploy_id: v.string(), site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/deploys/:deploy_id/restore',
    sValidator('param', v.object({ site_id: v.string(), deploy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/builds',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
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
  .post(
    '/sites/:site_id/builds',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          branch: v.string(),
          clear_cache: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit_sha: v.string(),
          draft: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          image: v.string(),
          review_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          template_id: v.string(),
          title: v.string(),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          zip: v.pipe(
            v.file(),
            v.description(
              "A zip file containing the site files to build.\nOnly used with Content-Type 'multipart/form-data'.\nAlternatively, set Content-Type to 'application/zip' and send the zip as the raw request body (no 'zip' parameter needed).\n",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deployed-branches',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/unlink_repo',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/sites/:site_id/enable', sValidator('param', v.object({ site_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:site_id/disable',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('query', v.object({ reason: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/dns', sValidator('param', v.object({ site_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/sites/:site_id/dns', sValidator('param', v.object({ site_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:site_id/rollback',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/agent_runners',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', AgentRunnerSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/service-instances',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/services/:addon/instances',
    sValidator('param', v.object({ site_id: v.string(), addon: v.string() })),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator(
      'param',
      v.object({ site_id: v.string(), addon: v.string(), instance_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator(
      'param',
      v.object({ site_id: v.string(), addon: v.string(), instance_id: v.string() }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator(
      'param',
      v.object({ site_id: v.string(), addon: v.string(), instance_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/identity/:identity_id/users/:user_id',
    sValidator(
      'param',
      v.object({ site_id: v.string(), identity_id: v.string(), user_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/identity/:identity_id/users/lookup',
    sValidator('param', v.object({ site_id: v.string(), identity_id: v.string() })),
    sValidator('json', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', SplitTestSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits/:split_test_id',
    sValidator('param', v.object({ site_id: v.string(), split_test_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/traffic_splits/:split_test_id',
    sValidator('param', v.object({ site_id: v.string(), split_test_id: v.string() })),
    sValidator('json', SplitTestSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/publish',
    sValidator('param', v.object({ site_id: v.string(), split_test_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/unpublish',
    sValidator('param', v.object({ site_id: v.string(), split_test_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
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
  .post(
    '/sites/:site_id/dev_servers',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('query', v.partial(v.object({ branch: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_servers',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('query', v.partial(v.object({ branch: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers/:dev_server_id',
    sValidator('param', v.object({ site_id: v.string(), dev_server_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_servers/:dev_server_id/state',
    sValidator('param', v.object({ site_id: v.string(), dev_server_id: v.string() })),
    sValidator(
      'json',
      v.object({
        state: v.picklist(['starting', 'live', 'error', 'done']),
        task_id: v.optional(v.string()),
        error: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_server_hooks',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_server_hooks',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', DevServerHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator('param', v.object({ site_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator('param', v.object({ site_id: v.string(), id: v.string() })),
    sValidator('json', DevServerHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator('param', v.object({ site_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ai-gateway/token',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ role: v.picklist(['netlifydb_owner', 'netlifydb_readonly']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', CreateDatabaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/branch',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', CreateDatabaseBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branches',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branch/:branch_id',
    sValidator('param', v.object({ site_id: v.string(), branch_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ role: v.picklist(['netlifydb_owner', 'netlifydb_readonly']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/branch/:branch_id',
    sValidator('param', v.object({ site_id: v.string(), branch_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/branch/:branch_id/reset',
    sValidator('param', v.object({ site_id: v.string(), branch_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          role: v.picklist(['netlifydb_owner', 'netlifydb_readonly']),
        }),
      ),
    ),
    sValidator('json', ResetDatabaseBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/branch/:branch_id/compute/settings',
    sValidator('param', v.object({ site_id: v.string(), branch_id: v.string() })),
    sValidator('json', DatabaseComputeSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', DatabaseComputeSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('query', v.partial(v.object({ branch: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations/:name',
    sValidator('param', v.object({ site_id: v.string(), name: v.string() })),
    sValidator('query', v.partial(v.object({ branch: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/migrations/:deploy_id',
    sValidator('param', v.object({ site_id: v.string(), deploy_id: v.string() })),
    sValidator('json', RunDatabaseMigrationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', CreateDatabaseSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/snapshots',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/snapshot/:snapshot_id',
    sValidator('param', v.object({ site_id: v.string(), snapshot_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot/:snapshot_id/restore',
    sValidator('param', v.object({ site_id: v.string(), snapshot_id: v.string() })),
    sValidator('json', RestoreDatabaseSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
