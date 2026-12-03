import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        include_tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        exclude_tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        tags_all: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        tags_any: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        tags_none: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name_contains: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.optional(
          v.picklist(['name', 'created_at', 'updated_at', 'size', 'last_access_time']),
          'created_at',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        include_public: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        hash: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets',
    sValidator(
      'form',
      v.object({
        file: v.pipe(v.file(), v.description('The asset file to upload')),
        hash: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(blake3|sha256):[a-f0-9]{64}$/)),
            v.description('Content hash of the file.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Optional asset ID for idempotent creation. If provided and asset exists, returns existing asset.',
            ),
          ),
        ),
        mime_type: v.optional(
          v.pipe(
            v.string(),
            v.description('MIME type of the asset (e.g., "image/png", "video/mp4")'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Display name for the asset'))),
        preview_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Optional preview asset ID. If not provided, images will use their own ID as preview.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'JSON-encoded array of freeform tag strings, e.g. \'["models","checkpoint"]\'. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
            ),
          ),
        ),
        user_metadata: v.optional(
          v.pipe(v.string(), v.description('Custom JSON metadata as a string')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/assets/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.looseObject({
            mime_type: v.pipe(v.string(), v.description('Updated MIME type of the asset')),
            name: v.pipe(v.string(), v.description('New display name for the asset')),
            preview_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Updated preview asset ID'),
            ),
            user_metadata: v.pipe(v.any(), v.description('Updated custom metadata')),
          }),
        ),
        v.check((input) => Object.keys(input).length >= 1),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/:id/content',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({ disposition: v.optional(v.picklist(['inline', 'attachment']), 'attachment') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/:id/tags',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        tags: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description('Tags to add to the asset'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:id/tags',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        tags: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description('Tags to remove from the asset'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/from-hash',
    sValidator(
      'json',
      v.object({
        hash: v.pipe(
          v.pipe(v.string(), v.regex(/^blake3:[a-f0-9]{64}$/)),
          v.description('Blake3 content hash of the existing asset (blake3: prefix)'),
        ),
        mime_type: v.optional(
          v.pipe(
            v.string(),
            v.description('MIME type of the asset (e.g., "image/png", "video/mp4")'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Display name for the asset reference (optional)')),
        ),
        tags: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description(
            'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
          ),
        ),
        user_metadata: v.optional(
          v.pipe(v.any(), v.description('Custom metadata for this asset reference')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/assets/hash/:hash',
    sValidator(
      'param',
      v.object({
        hash: v.pipe(
          v.pipe(v.string(), v.regex(/^blake3:[a-f0-9]{64}$/)),
          v.metadata({
            examples: ['blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/assets/prune', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/assets/seed',
    sValidator(
      'json',
      v.partial(
        v.object({
          roots: v.pipe(
            v.array(v.string()),
            v.description('Root folder paths to scan (if omitted, scans all)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/assets/seed/cancel', (c) => { throw new Error('Not implemented') })
  .get('/api/assets/seed/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/assets/tags/refine',
    sValidator(
      'query',
      v.object({
        include_tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        exclude_tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        tags_all: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        tags_any: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        tags_none: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name_contains: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        include_public: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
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
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
              v.description('Optional label for the bundle.'),
            ),
            workflow: v.pipe(
              v.nullable(v.any()),
              v.description('The workflow open in ComfyUI, sent as is.'),
            ),
          }),
        ),
        v.description('A JSON object; `{}` is valid. Null members count as absent.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/deploy/summary', (c) => { throw new Error('Not implemented') })
  .get('/api/embeddings', (c) => { throw new Error('Not implemented') })
  .get('/api/experiment/models', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/experiment/models/:folder',
    sValidator(
      'param',
      v.object({ folder: v.pipe(v.string(), v.metadata({ examples: ['checkpoints'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/extensions', (c) => { throw new Error('Not implemented') })
  .get('/api/features', (c) => { throw new Error('Not implemented') })
  .post('/api/feedback', sValidator('json', FeedbackRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/files/mask-layers',
    sValidator(
      'query',
      v.object({ filename: v.pipe(v.string(), v.metadata({ examples: ['abc123def456.png'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/free',
    sValidator(
      'json',
      v.partial(
        v.object({
          free_memory: v.pipe(
            v.boolean(),
            v.description('Run garbage collection and free cached memory'),
          ),
          unload_models: v.pipe(v.boolean(), v.description('Unload all models from VRAM/RAM')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/global_subgraphs', (c) => { throw new Error('Not implemented') })
  .get('/api/global_subgraphs/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/history', sValidator('json', HistoryManageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/history_v2',
    sValidator(
      'query',
      v.object({
        max_items: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/history_v2/:prompt_id',
    sValidator('param', v.object({ prompt_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/i18n', (c) => { throw new Error('Not implemented') })
  .post('/api/interrupt', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/job/:job_id/status',
    sValidator(
      'param',
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs',
    sValidator(
      'query',
      v.object({
        status: v.optional(v.string()),
        workflow_id: v.optional(v.string()),
        output_type: v.optional(v.picklist(['image', 'video', 'audio', '3d'])),
        sort_by: v.optional(v.picklist(['create_time', 'execution_time']), 'create_time'),
        sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        after: v.optional(v.string()),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id',
    sValidator(
      'param',
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ short_link: v.picklist(['ephemeral_tool_chain', 'default']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id/assets',
    sValidator(
      'param',
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:job_id/cancel',
    sValidator(
      'param',
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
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
    sValidator('json', v.pipe(v.any(), v.description('Settings to update as key-value pairs'))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.pipe(v.any(), v.description('New value for the setting'))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/system_stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tags',
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        order: v.optional(v.picklist(['count_desc', 'name_asc']), 'count_desc'),
        include_zero: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_public: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    sValidator(
      'query',
      v.object({
        task_name: v.optional(v.string()),
        idempotency_key: v.optional(v.string()),
        status: v.optional(v.string()),
        created_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:task_id',
    sValidator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/image',
    sValidator(
      'form',
      v.object({
        image: v.pipe(v.file(), v.description('The image file to upload')),
        overwrite: v.optional(
          v.pipe(v.string(), v.description('Whether to overwrite existing file (true/false)')),
        ),
        subfolder: v.optional(v.pipe(v.string(), v.description('Optional subfolder path'))),
        type: v.optional(v.pipe(v.string(), v.description('Upload type (defaults to "output")'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/mask',
    sValidator(
      'form',
      v.object({
        image: v.pipe(v.file(), v.description('The mask image file to upload')),
        original_ref: v.pipe(
          v.string(),
          v.description('JSON string containing reference to the original image'),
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
      v.object({
        dir: v.optional(v.string()),
        recurse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        split: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        full_info: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/userdata/:file', sValidator('param', v.object({ file: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/userdata/:file',
    sValidator('param', v.object({ file: v.string() })),
    sValidator(
      'query',
      v.object({
        overwrite: v.optional(v.picklist(['true', 'false']), 'true'),
        full_info: v.optional(v.picklist(['true', 'false']), 'false'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/userdata/:file', sValidator('param', v.object({ file: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/userdata/:file/move/:dest',
    sValidator('param', v.object({ file: v.string(), dest: v.string() })),
    sValidator('query', v.object({ overwrite: v.optional(v.picklist(['true', 'false']), 'true') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/userdata/:file/publish',
    sValidator('param', v.object({ file: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/userdata/:file/publish',
    sValidator('param', v.object({ file: v.string() })),
    sValidator('json', PublishWorkflowAssetsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users', (c) => { throw new Error('Not implemented') })
  .get('/api/vhs/queryvideo', sValidator('query', v.object({ filename: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/view',
    sValidator(
      'query',
      v.object({
        filename: v.pipe(v.string(), v.metadata({ examples: ['ComfyUI_00004_.png'] })),
        subfolder: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tests/foo/bar'] }))),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['output'] }))),
        fullpath: v.optional(v.string()),
        format: v.optional(v.string()),
        frame_rate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        workflow: v.optional(v.string()),
        timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1234567890] }),
          ),
        ),
        channel: v.optional(v.pipe(v.string(), v.metadata({ examples: ['rgb'] }))),
        res: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 64, maximum: 1024 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(64),
              v.maxValue(1024),
            ),
            v.metadata({ examples: [256] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/workflow_templates', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/workflows',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        name: v.optional(v.string()),
        default_view: v.optional(v.picklist(['workflow', 'app'])),
        sort: v.optional(v.picklist(['create_time', 'update_time', 'name']), 'create_time'),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/workflows', sValidator('json', CreateWorkflowRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/workflows/:workflow_id',
    sValidator('param', v.object({ workflow_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/workflows/:workflow_id',
    sValidator('param', v.object({ workflow_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/workflows/:workflow_id',
    sValidator('param', v.object({ workflow_id: v.string() })),
    sValidator('json', UpdateWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/:workflow_id/content',
    sValidator('param', v.object({ workflow_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/fork',
    sValidator('param', v.object({ workflow_id: v.string() })),
    sValidator('json', ForkWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/versions',
    sValidator('param', v.object({ workflow_id: v.string() })),
    sValidator('json', CreateWorkflowVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/published/:share_id',
    sValidator('param', v.object({ share_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
