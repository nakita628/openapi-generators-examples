import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        include_tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_all: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_any: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_none: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name_contains: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sort: z
          .enum(['name', 'created_at', 'updated_at', 'size', 'last_access_time'])
          .default('created_at')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        include_public: z.stringbool().default(true).exactOptional(),
        hash: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets',
    sValidator(
      'form',
      z.object({
        file: z.file().meta({ description: 'The asset file to upload' }),
        hash: z
          .string()
          .regex(/^(blake3|sha256):[a-f0-9]{64}$/)
          .meta({ description: 'Content hash of the file.' })
          .exactOptional(),
        id: z
          .uuid()
          .meta({
            description:
              'Optional asset ID for idempotent creation. If provided and asset exists, returns existing asset.',
          })
          .exactOptional(),
        mime_type: z
          .string()
          .meta({ description: 'MIME type of the asset (e.g., "image/png", "video/mp4")' })
          .exactOptional(),
        name: z.string().meta({ description: 'Display name for the asset' }).exactOptional(),
        preview_id: z
          .uuid()
          .meta({
            description:
              'Optional preview asset ID. If not provided, images will use their own ID as preview.',
          })
          .exactOptional(),
        tags: z
          .string()
          .meta({
            description:
              'JSON-encoded array of freeform tag strings, e.g. \'["models","checkpoint"]\'. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
          })
          .exactOptional(),
        user_metadata: z
          .string()
          .meta({ description: 'Custom JSON metadata as a string' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/assets/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/assets/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z
        .looseObject({
          mime_type: z
            .string()
            .meta({ description: 'Updated MIME type of the asset' })
            .exactOptional(),
          name: z.string().meta({ description: 'New display name for the asset' }).exactOptional(),
          preview_id: z.uuid().meta({ description: 'Updated preview asset ID' }).exactOptional(),
          user_metadata: z.any().meta({ description: 'Updated custom metadata' }).exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/assets/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/assets/:id/content',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        disposition: z.enum(['inline', 'attachment']).default('attachment').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/:id/tags',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        tags: z.array(z.string()).min(1).meta({ description: 'Tags to add to the asset' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:id/tags',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        tags: z.array(z.string()).min(1).meta({ description: 'Tags to remove from the asset' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/from-hash',
    sValidator(
      'json',
      z.object({
        hash: z
          .string()
          .regex(/^blake3:[a-f0-9]{64}$/)
          .meta({ description: 'Blake3 content hash of the existing asset (blake3: prefix)' }),
        mime_type: z
          .string()
          .meta({ description: 'MIME type of the asset (e.g., "image/png", "video/mp4")' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Display name for the asset reference (optional)' })
          .exactOptional(),
        tags: z
          .array(z.string())
          .min(1)
          .meta({
            description:
              'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
          }),
        user_metadata: z
          .any()
          .meta({ description: 'Custom metadata for this asset reference' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/assets/hash/:hash',
    sValidator(
      'param',
      z.object({
        hash: z
          .string()
          .regex(/^blake3:[a-f0-9]{64}$/)
          .meta({
            examples: ['blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/assets/prune', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/assets/seed',
    sValidator(
      'json',
      z.object({
        roots: z
          .array(z.string())
          .meta({ description: 'Root folder paths to scan (if omitted, scans all)' })
          .exactOptional(),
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
      z.object({
        include_tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_all: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_any: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags_none: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name_contains: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        include_public: z.stringbool().default(true).exactOptional(),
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
      z
        .object({
          name: z
            .string()
            .max(200)
            .nullable()
            .meta({ description: 'Optional label for the bundle.' })
            .exactOptional(),
          workflow: z
            .any()
            .nullable()
            .meta({ description: 'The workflow open in ComfyUI, sent as is.' })
            .exactOptional(),
        })
        .meta({ description: 'A JSON object; `{}` is valid. Null members count as absent.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/deploy/summary', (c) => { throw new Error('Not implemented') })
  .get('/api/embeddings', (c) => { throw new Error('Not implemented') })
  .get('/api/experiment/models', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/experiment/models/:folder',
    sValidator('param', z.object({ folder: z.string().meta({ examples: ['checkpoints'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/extensions', (c) => { throw new Error('Not implemented') })
  .get('/api/features', (c) => { throw new Error('Not implemented') })
  .post('/api/feedback', sValidator('json', FeedbackRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/files/mask-layers',
    sValidator(
      'query',
      z.object({ filename: z.string().meta({ examples: ['abc123def456.png'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/free',
    sValidator(
      'json',
      z.object({
        free_memory: z
          .boolean()
          .meta({ description: 'Run garbage collection and free cached memory' })
          .exactOptional(),
        unload_models: z
          .boolean()
          .meta({ description: 'Unload all models from VRAM/RAM' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/global_subgraphs', (c) => { throw new Error('Not implemented') })
  .get('/api/global_subgraphs/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/history', sValidator('json', HistoryManageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/history_v2',
    sValidator(
      'query',
      z.object({
        max_items: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/history_v2/:prompt_id',
    sValidator('param', z.object({ prompt_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/i18n', (c) => { throw new Error('Not implemented') })
  .post('/api/interrupt', (c) => { throw new Error('Not implemented') })
  .get('/api/job/:job_id/status', sValidator('param', z.object({ job_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jobs',
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        workflow_id: z.string().exactOptional(),
        output_type: z.enum(['image', 'video', 'audio', '3d']).exactOptional(),
        sort_by: z.enum(['create_time', 'execution_time']).default('create_time').exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        after: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id',
    sValidator('param', z.object({ job_id: z.uuid() })),
    sValidator(
      'query',
      z.object({ short_link: z.enum(['ephemeral_tool_chain', 'default']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id/assets',
    sValidator('param', z.object({ job_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/jobs/:job_id/cancel', sValidator('param', z.object({ job_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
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
    sValidator('json', z.any().meta({ description: 'Settings to update as key-value pairs' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.any().meta({ description: 'New value for the setting' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/system_stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tags',
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order: z.enum(['count_desc', 'name_asc']).default('count_desc').exactOptional(),
        include_zero: z.stringbool().default(false).exactOptional(),
        include_public: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    sValidator(
      'query',
      z.object({
        task_name: z.string().exactOptional(),
        idempotency_key: z.string().exactOptional(),
        status: z.string().exactOptional(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before: z.iso.datetime({ offset: true }).exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tasks/:task_id', sValidator('param', z.object({ task_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload/image',
    sValidator(
      'form',
      z.object({
        image: z.file().meta({ description: 'The image file to upload' }),
        overwrite: z
          .string()
          .meta({ description: 'Whether to overwrite existing file (true/false)' })
          .exactOptional(),
        subfolder: z.string().meta({ description: 'Optional subfolder path' }).exactOptional(),
        type: z
          .string()
          .meta({ description: 'Upload type (defaults to "output")' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/mask',
    sValidator(
      'form',
      z.object({
        image: z.file().meta({ description: 'The mask image file to upload' }),
        original_ref: z
          .string()
          .meta({ description: 'JSON string containing reference to the original image' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/userdata',
    sValidator(
      'query',
      z.object({
        dir: z.string().exactOptional(),
        recurse: z.stringbool().default(false).exactOptional(),
        split: z.stringbool().default(false).exactOptional(),
        full_info: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/userdata/:file', sValidator('param', z.object({ file: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/userdata/:file',
    sValidator('param', z.object({ file: z.string() })),
    sValidator(
      'query',
      z.object({
        overwrite: z.enum(['true', 'false']).default('true').exactOptional(),
        full_info: z.enum(['true', 'false']).default('false').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/userdata/:file', sValidator('param', z.object({ file: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/userdata/:file/move/:dest',
    sValidator('param', z.object({ file: z.string(), dest: z.string() })),
    sValidator(
      'query',
      z.object({ overwrite: z.enum(['true', 'false']).default('true').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/userdata/:file/publish',
    sValidator('param', z.object({ file: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/userdata/:file/publish',
    sValidator('param', z.object({ file: z.string() })),
    sValidator('json', PublishWorkflowAssetsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users', (c) => { throw new Error('Not implemented') })
  .get('/api/vhs/queryvideo', sValidator('query', z.object({ filename: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/view',
    sValidator(
      'query',
      z.object({
        filename: z.string().meta({ examples: ['ComfyUI_00004_.png'] }),
        subfolder: z
          .string()
          .meta({ examples: ['tests/foo/bar'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['output'] })
          .exactOptional(),
        fullpath: z.string().exactOptional(),
        format: z.string().exactOptional(),
        frame_rate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        workflow: z.string().exactOptional(),
        timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1234567890] })
          .exactOptional(),
        channel: z
          .string()
          .meta({ examples: ['rgb'] })
          .exactOptional(),
        res: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(64).max(1024),
          )
          .meta({ examples: [256] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/workflow_templates', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/workflows',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        name: z.string().exactOptional(),
        default_view: z.enum(['workflow', 'app']).exactOptional(),
        sort: z.enum(['create_time', 'update_time', 'name']).default('create_time').exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/workflows', sValidator('json', CreateWorkflowRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/workflows/:workflow_id',
    sValidator('param', z.object({ workflow_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/workflows/:workflow_id',
    sValidator('param', z.object({ workflow_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/workflows/:workflow_id',
    sValidator('param', z.object({ workflow_id: z.string() })),
    sValidator('json', UpdateWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/:workflow_id/content',
    sValidator('param', z.object({ workflow_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/fork',
    sValidator('param', z.object({ workflow_id: z.string() })),
    sValidator('json', ForkWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/versions',
    sValidator('param', z.object({ workflow_id: z.string() })),
    sValidator('json', CreateWorkflowVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/published/:share_id',
    sValidator('param', z.object({ share_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
