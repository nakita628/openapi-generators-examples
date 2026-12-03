import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateWorkflowRequestSchema,
  CreateWorkflowVersionRequestSchema,
  FeedbackRequestSchema,
  ForkWorkflowRequestSchema,
  HistoryManageRequestSchema,
  JobsCancelRequestSchema,
  PromptRequestSchema,
  PublishWorkflowAssetsRequestSchema,
  QueueManageRequestSchema,
  UpdateWorkflowRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/assets',
    sValidator(
      'query',
      type({
        'include_tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude_tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags_all?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags_any?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags_none?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name_contains?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort?': "'name' | 'created_at' | 'updated_at' | 'size' | 'last_access_time'",
        'order?': "'asc' | 'desc'",
        'include_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hash?': 'string',
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets',
    sValidator(
      'form',
      type({
        file: type('File').describe('The asset file to upload'),
        'hash?': type('string')
          .and(/^(blake3|sha256):[a-f0-9]{64}$/)
          .describe('Content hash of the file.'),
        'id?': type('string.uuid').describe(
          'Optional asset ID for idempotent creation. If provided and asset exists, returns existing asset.',
        ),
        'mime_type?': type('string').describe(
          'MIME type of the asset (e.g., "image/png", "video/mp4")',
        ),
        'name?': type('string').describe('Display name for the asset'),
        'preview_id?': type('string.uuid').describe(
          'Optional preview asset ID. If not provided, images will use their own ID as preview.',
        ),
        'tags?': type('string').describe(
          'JSON-encoded array of freeform tag strings, e.g. \'["models","checkpoint"]\'. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
        ),
        'user_metadata?': type('string').describe('Custom JSON metadata as a string'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/assets/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/assets/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'mime_type?': type('string').describe('Updated MIME type of the asset'),
        'name?': type('string').describe('New display name for the asset'),
        'preview_id?': type('string.uuid').describe('Updated preview asset ID'),
        'user_metadata?': type('unknown').describe('Updated custom metadata'),
      }).narrow((data) => Object.keys(data).length >= 1),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/assets/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/assets/:id/content',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'disposition?': "'inline' | 'attachment'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/:id/tags',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        tags: type('string[]').and(type('unknown[] >= 1')).describe('Tags to add to the asset'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:id/tags',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        tags: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe('Tags to remove from the asset'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/from-hash',
    sValidator(
      'json',
      type({
        hash: type('string')
          .and(/^blake3:[a-f0-9]{64}$/)
          .describe('Blake3 content hash of the existing asset (blake3: prefix)'),
        'mime_type?': type('string').describe(
          'MIME type of the asset (e.g., "image/png", "video/mp4")',
        ),
        'name?': type('string').describe('Display name for the asset reference (optional)'),
        tags: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
          ),
        'user_metadata?': type('unknown').describe('Custom metadata for this asset reference'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/assets/hash/:hash',
    sValidator('param', type({ hash: type('string').and(/^blake3:[a-f0-9]{64}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/assets/prune', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/assets/seed',
    sValidator(
      'json',
      type({
        'roots?': type('string[]').describe('Root folder paths to scan (if omitted, scans all)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/assets/seed/cancel', (c) => { throw new Error('Not implemented') })
  .get('/api/assets/seed/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/assets/tags/refine',
    sValidator(
      'query',
      type({
        'include_tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude_tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags_all?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags_any?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags_none?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name_contains?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'include_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/billing/churnkey/auth', (c) => { throw new Error('Not implemented') })
  .get('/api/default_workflow', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/deploy/bundle',
    sValidator(
      'json',
      type({
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        )
          .or('null')
          .describe('Optional label for the bundle.'),
        'workflow?': type('unknown | null').describe('The workflow open in ComfyUI, sent as is.'),
      }).describe('A JSON object; `{}` is valid. Null members count as absent.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/deploy/summary', (c) => { throw new Error('Not implemented') })
  .get('/api/embeddings', (c) => { throw new Error('Not implemented') })
  .get('/api/experiment/models', (c) => { throw new Error('Not implemented') })
  .get('/api/experiment/models/:folder', sValidator('param', type({ folder: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/extensions', (c) => { throw new Error('Not implemented') })
  .get('/api/features', (c) => { throw new Error('Not implemented') })
  .post('/api/feedback', sValidator('json', FeedbackRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/files/mask-layers', sValidator('query', type({ filename: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/free',
    sValidator(
      'json',
      type({
        'free_memory?': type('boolean').describe('Run garbage collection and free cached memory'),
        'unload_models?': type('boolean').describe('Unload all models from VRAM/RAM'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/global_subgraphs', (c) => { throw new Error('Not implemented') })
  .get('/api/global_subgraphs/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/history', sValidator('json', HistoryManageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/history_v2',
    sValidator(
      'query',
      type({
        'max_items?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/history_v2/:prompt_id', sValidator('param', type({ prompt_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/i18n', (c) => { throw new Error('Not implemented') })
  .post('/api/interrupt', (c) => { throw new Error('Not implemented') })
  .get('/api/job/:job_id/status', sValidator('param', type({ job_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jobs',
    sValidator(
      'query',
      type({
        'status?': 'string',
        'workflow_id?': 'string',
        'output_type?': "'image' | 'video' | 'audio' | '3d'",
        'sort_by?': "'create_time' | 'execution_time'",
        'sort_order?': "'asc' | 'desc'",
        'after?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id',
    sValidator('param', type({ job_id: 'string.uuid' })),
    sValidator('query', type({ 'short_link?': "'ephemeral_tool_chain' | 'default'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id/assets',
    sValidator('param', type({ job_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/jobs/:job_id/cancel', sValidator('param', type({ job_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post('/api/jobs/cancel', sValidator('json', JobsCancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/node_replacements', (c) => { throw new Error('Not implemented') })
  .get('/api/object_info', (c) => { throw new Error('Not implemented') })
  .get('/api/prompt', (c) => { throw new Error('Not implemented') })
  .post('/api/prompt', sValidator('json', PromptRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/queue', (c) => { throw new Error('Not implemented') })
  .post('/api/queue', sValidator('json', QueueManageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/settings', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings',
    sValidator('json', type('unknown').describe('Settings to update as key-value pairs')),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type('unknown').describe('New value for the setting')),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/system_stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tags',
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order?': "'count_desc' | 'name_asc'",
        'include_zero?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    sValidator(
      'query',
      type({
        'task_name?': 'string',
        'idempotency_key?': 'string',
        'status?': 'string',
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sort_order?': "'asc' | 'desc'",
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tasks/:task_id', sValidator('param', type({ task_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload/image',
    sValidator(
      'form',
      type({
        image: type('File').describe('The image file to upload'),
        'overwrite?': type('string').describe('Whether to overwrite existing file (true/false)'),
        'subfolder?': type('string').describe('Optional subfolder path'),
        'type?': type('string').describe('Upload type (defaults to "output")'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/mask',
    sValidator(
      'form',
      type({
        image: type('File').describe('The mask image file to upload'),
        original_ref: type('string').describe(
          'JSON string containing reference to the original image',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/userdata',
    sValidator(
      'query',
      type({
        'dir?': 'string',
        'recurse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'split?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/userdata/:file', sValidator('param', type({ file: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/userdata/:file',
    sValidator('param', type({ file: 'string' })),
    sValidator(
      'query',
      type({ 'overwrite?': "'true' | 'false'", 'full_info?': "'true' | 'false'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/userdata/:file', sValidator('param', type({ file: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/userdata/:file/move/:dest',
    sValidator('param', type({ file: 'string', dest: 'string' })),
    sValidator('query', type({ 'overwrite?': "'true' | 'false'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/userdata/:file/publish', sValidator('param', type({ file: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/userdata/:file/publish',
    sValidator('param', type({ file: 'string' })),
    sValidator('json', PublishWorkflowAssetsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users', (c) => { throw new Error('Not implemented') })
  .get('/api/vhs/queryvideo', sValidator('query', type({ filename: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/view',
    sValidator(
      'query',
      type({
        filename: 'string',
        'subfolder?': 'string',
        'type?': 'string',
        'fullpath?': 'string',
        'format?': 'string',
        'frame_rate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'workflow?': 'string',
        'timestamp?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'channel?': 'string',
        'res?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 64 & number.integer <= 1024'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/workflow_templates', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/workflows',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
        'default_view?': "'workflow' | 'app'",
        'sort?': "'create_time' | 'update_time' | 'name'",
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/workflows', sValidator('json', CreateWorkflowRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/workflows/:workflow_id',
    sValidator('param', type({ workflow_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/workflows/:workflow_id',
    sValidator('param', type({ workflow_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/workflows/:workflow_id',
    sValidator('param', type({ workflow_id: 'string' })),
    sValidator('json', UpdateWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/:workflow_id/content',
    sValidator('param', type({ workflow_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/fork',
    sValidator('param', type({ workflow_id: 'string' })),
    sValidator('json', ForkWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/versions',
    sValidator('param', type({ workflow_id: 'string' })),
    sValidator('json', CreateWorkflowVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/published/:share_id',
    sValidator('param', type({ share_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
