import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'name?': 'string',
        'filter?': "'all' | 'owner' | 'guest'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites',
    sValidator(
      'query',
      type({
        'configure_dns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/sites/:site_id', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sites/:site_id',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/ssl', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:site_id/ssl',
    sValidator('param', type({ site_id: 'string' })),
    sValidator(
      'query',
      type({ 'certificate?': 'string', 'key?': 'string', 'ca_certificates?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ssl/certificates',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('query', type({ domain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/functions',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/forms', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/sites/:site_id/forms/:form_id',
    sValidator('param', type({ site_id: 'string', form_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/submissions',
    sValidator('param', type({ site_id: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/files', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/sites/:site_id/assets', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:site_id/assets',
    sValidator('param', type({ site_id: 'string' })),
    sValidator(
      'query',
      type({
        name: 'string',
        size: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        content_type: 'string',
        'visibility?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets/:asset_id',
    sValidator('param', type({ site_id: 'string', asset_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/assets/:asset_id',
    sValidator('param', type({ site_id: 'string', asset_id: 'string' })),
    sValidator('query', type({ state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/assets/:asset_id',
    sValidator('param', type({ site_id: 'string', asset_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/assets/:asset_id/public_signature',
    sValidator('param', type({ site_id: 'string', asset_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/files/:file_path',
    sValidator('param', type({ site_id: 'string', file_path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/snippets', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:site_id/snippets',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator('param', type({ site_id: 'string', snippet_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator('param', type({ site_id: 'string', snippet_id: 'string' })),
    sValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/snippets/:snippet_id',
    sValidator('param', type({ site_id: 'string', snippet_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/metadata', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:site_id/metadata',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', MetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/build_hooks', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:site_id/build_hooks',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', BuildHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/build_hooks/:id',
    sValidator('param', type({ site_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/build_hooks/:id',
    sValidator('param', type({ site_id: 'string', id: 'string' })),
    sValidator('json', BuildHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/build_hooks/:id',
    sValidator('param', type({ site_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys',
    sValidator('param', type({ site_id: 'string' })),
    sValidator(
      'query',
      type({
        'deploy-previews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'production?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'state?':
          "'new' | 'pending_review' | 'accepted' | 'rejected' | 'enqueued' | 'building' | 'uploading' | 'uploaded' | 'preparing' | 'prepared' | 'processing' | 'processed' | 'ready' | 'error' | 'retrying'",
        'branch?': 'string',
        'latest-published?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/deploys',
    sValidator('param', type({ site_id: 'string' })),
    sValidator(
      'query',
      type({
        'deploy-previews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'production?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'state?':
          "'new' | 'pending_review' | 'accepted' | 'rejected' | 'enqueued' | 'building' | 'uploading' | 'uploaded' | 'preparing' | 'prepared' | 'processing' | 'processed' | 'ready' | 'error' | 'retrying'",
        'branch?': 'string',
        'latest-published?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'title?': 'string',
      }),
    ),
    sValidator('json', DeployFilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator('param', type({ site_id: 'string', deploy_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator('param', type({ site_id: 'string', deploy_id: 'string' })),
    sValidator('query', type({ 'commit_ref?': 'string' })),
    sValidator('json', DeployFilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/deploys/:deploy_id',
    sValidator('param', type({ deploy_id: 'string', site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/deploys/:deploy_id/restore',
    sValidator('param', type({ site_id: 'string', deploy_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/builds',
    sValidator('param', type({ site_id: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/builds',
    sValidator('param', type({ site_id: 'string' })),
    sValidator(
      'query',
      type({
        'branch?': 'string',
        'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_sha?': 'string',
        'draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'image?': 'string',
        'review_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'template_id?': 'string',
        'title?': 'string',
      }),
    ),
    sValidator(
      'form',
      type({
        'zip?': type('File').describe(
          "A zip file containing the site files to build.\nOnly used with Content-Type 'multipart/form-data'.\nAlternatively, set Content-Type to 'application/zip' and send the zip as the raw request body (no 'zip' parameter needed).\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/deployed-branches',
    sValidator('param', type({ site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/sites/:site_id/unlink_repo', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/sites/:site_id/enable', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:site_id/disable',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('query', type({ reason: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:site_id/dns', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/sites/:site_id/dns', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/sites/:site_id/rollback', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:site_id/agent_runners',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', AgentRunnerSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/service-instances',
    sValidator('param', type({ site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/services/:addon/instances',
    sValidator('param', type({ site_id: 'string', addon: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator('param', type({ site_id: 'string', addon: 'string', instance_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator('param', type({ site_id: 'string', addon: 'string', instance_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/services/:addon/instances/:instance_id',
    sValidator('param', type({ site_id: 'string', addon: 'string', instance_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/identity/:identity_id/users/:user_id',
    sValidator('param', type({ site_id: 'string', identity_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/identity/:identity_id/users/lookup',
    sValidator('param', type({ site_id: 'string', identity_id: 'string' })),
    sValidator('json', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits',
    sValidator('param', type({ site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', SplitTestSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/traffic_splits/:split_test_id',
    sValidator('param', type({ site_id: 'string', split_test_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/traffic_splits/:split_test_id',
    sValidator('param', type({ site_id: 'string', split_test_id: 'string' })),
    sValidator('json', SplitTestSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/publish',
    sValidator('param', type({ site_id: 'string', split_test_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/traffic_splits/:split_test_id/unpublish',
    sValidator('param', type({ site_id: 'string', split_test_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers',
    sValidator('param', type({ site_id: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_servers',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('query', type({ 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_servers',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('query', type({ 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_servers/:dev_server_id',
    sValidator('param', type({ site_id: 'string', dev_server_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_servers/:dev_server_id/state',
    sValidator('param', type({ site_id: 'string', dev_server_id: 'string' })),
    sValidator(
      'json',
      type({
        state: "'starting' | 'live' | 'error' | 'done'",
        'task_id?': 'string',
        'error?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_server_hooks',
    sValidator('param', type({ site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/dev_server_hooks',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', DevServerHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator('param', type({ site_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator('param', type({ site_id: 'string', id: 'string' })),
    sValidator('json', DevServerHookSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/dev_server_hooks/:id',
    sValidator('param', type({ site_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/ai-gateway/token',
    sValidator('param', type({ site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('query', type({ 'role?': "'netlifydb_owner' | 'netlifydb_readonly'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', CreateDatabaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sites/:site_id/database', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:site_id/database/branch',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', CreateDatabaseBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branches',
    sValidator('param', type({ site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/branch/:branch_id',
    sValidator('param', type({ site_id: 'string', branch_id: 'string' })),
    sValidator('query', type({ 'role?': "'netlifydb_owner' | 'netlifydb_readonly'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/branch/:branch_id',
    sValidator('param', type({ site_id: 'string', branch_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/branch/:branch_id/reset',
    sValidator('param', type({ site_id: 'string', branch_id: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'role?': "'netlifydb_owner' | 'netlifydb_readonly'",
      }),
    ),
    sValidator('json', ResetDatabaseBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/branch/:branch_id/compute/settings',
    sValidator('param', type({ site_id: 'string', branch_id: 'string' })),
    sValidator('json', DatabaseComputeSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', type({ site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', DatabaseComputeSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/compute/settings',
    sValidator('param', type({ site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('query', type({ 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/migrations/:name',
    sValidator('param', type({ site_id: 'string', name: 'string' })),
    sValidator('query', type({ 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/migrations/:deploy_id',
    sValidator('param', type({ site_id: 'string', deploy_id: 'string' })),
    sValidator('json', RunDatabaseMigrationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', CreateDatabaseSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/database/snapshots',
    sValidator('param', type({ site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/database/snapshot/:snapshot_id',
    sValidator('param', type({ site_id: 'string', snapshot_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/database/snapshot/:snapshot_id/restore',
    sValidator('param', type({ site_id: 'string', snapshot_id: 'string' })),
    sValidator('json', RestoreDatabaseSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
