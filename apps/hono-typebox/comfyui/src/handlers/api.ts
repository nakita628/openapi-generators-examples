import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        include_tags: Type.Optional(Type.Array(Type.String())),
        exclude_tags: Type.Optional(Type.Array(Type.String())),
        tags_all: Type.Optional(Type.Array(Type.String())),
        tags_any: Type.Optional(Type.Array(Type.String())),
        tags_none: Type.Optional(Type.Array(Type.String())),
        name_contains: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('name'),
              Type.Literal('created_at'),
              Type.Literal('updated_at'),
              Type.Literal('size'),
              Type.Literal('last_access_time'),
            ],
            { default: 'created_at' },
          ),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        include_public: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hash: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets',
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({ description: 'The asset file to upload' }),
        hash: Type.Optional(
          Type.String({
            pattern: '^(blake3|sha256):[a-f0-9]{64}$',
            description: 'Content hash of the file.',
          }),
        ),
        id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Optional asset ID for idempotent creation. If provided and asset exists, returns existing asset.',
          }),
        ),
        mime_type: Type.Optional(
          Type.String({ description: 'MIME type of the asset (e.g., "image/png", "video/mp4")' }),
        ),
        name: Type.Optional(Type.String({ description: 'Display name for the asset' })),
        preview_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Optional preview asset ID. If not provided, images will use their own ID as preview.',
          }),
        ),
        tags: Type.Optional(
          Type.String({
            description:
              'JSON-encoded array of freeform tag strings, e.g. \'["models","checkpoint"]\'. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
          }),
        ),
        user_metadata: Type.Optional(
          Type.String({ description: 'Custom JSON metadata as a string' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/assets/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          mime_type: Type.Optional(Type.String({ description: 'Updated MIME type of the asset' })),
          name: Type.Optional(Type.String({ description: 'New display name for the asset' })),
          preview_id: Type.Optional(
            Type.String({ format: 'uuid', description: 'Updated preview asset ID' }),
          ),
          user_metadata: Type.Optional(Type.Any({ description: 'Updated custom metadata' })),
        },
        { minProperties: 1 },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/:id/content',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        disposition: Type.Optional(
          Type.Union([Type.Literal('inline'), Type.Literal('attachment')], {
            default: 'attachment',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/:id/tags',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Array(Type.String(), { minItems: 1, description: 'Tags to add to the asset' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:id/tags',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Array(Type.String(), {
          minItems: 1,
          description: 'Tags to remove from the asset',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/from-hash',
    tbValidator(
      'json',
      Type.Object({
        hash: Type.String({
          pattern: '^blake3:[a-f0-9]{64}$',
          description: 'Blake3 content hash of the existing asset (blake3: prefix)',
        }),
        mime_type: Type.Optional(
          Type.String({ description: 'MIME type of the asset (e.g., "image/png", "video/mp4")' }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Display name for the asset reference (optional)' }),
        ),
        tags: Type.Array(Type.String(), {
          minItems: 1,
          description:
            'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
        }),
        user_metadata: Type.Optional(
          Type.Any({ description: 'Custom metadata for this asset reference' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/assets/hash/:hash',
    tbValidator(
      'param',
      Type.Object({
        hash: Type.String({
          pattern: '^blake3:[a-f0-9]{64}$',
          examples: ['blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/assets/prune', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/assets/seed',
    tbValidator(
      'json',
      Type.Object({
        roots: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Root folder paths to scan (if omitted, scans all)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/assets/seed/cancel', (c) => { throw new Error('Not implemented') })
  .get('/api/assets/seed/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/assets/tags/refine',
    tbValidator(
      'query',
      Type.Object({
        include_tags: Type.Optional(Type.Array(Type.String())),
        exclude_tags: Type.Optional(Type.Array(Type.String())),
        tags_all: Type.Optional(Type.Array(Type.String())),
        tags_any: Type.Optional(Type.Array(Type.String())),
        tags_none: Type.Optional(Type.Array(Type.String())),
        name_contains: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include_public: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/billing/churnkey/auth', (c) => { throw new Error('Not implemented') })
  .get('/api/default_workflow', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/deploy/bundle',
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.Union([
              Type.String({ maxLength: 200, description: 'Optional label for the bundle.' }),
              Type.Null(),
            ]),
          ),
          workflow: Type.Optional(
            Type.Union([
              Type.Any({ description: 'The workflow open in ComfyUI, sent as is.' }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'A JSON object; `{}` is valid. Null members count as absent.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/deploy/summary', (c) => { throw new Error('Not implemented') })
  .get('/api/embeddings', (c) => { throw new Error('Not implemented') })
  .get('/api/experiment/models', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/experiment/models/:folder',
    tbValidator('param', Type.Object({ folder: Type.String({ examples: ['checkpoints'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/extensions', (c) => { throw new Error('Not implemented') })
  .get('/api/features', (c) => { throw new Error('Not implemented') })
  .post('/api/feedback', tbValidator('json', FeedbackRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/files/mask-layers',
    tbValidator(
      'query',
      Type.Object({ filename: Type.String({ examples: ['abc123def456.png'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/free',
    tbValidator(
      'json',
      Type.Object({
        free_memory: Type.Optional(
          Type.Boolean({ description: 'Run garbage collection and free cached memory' }),
        ),
        unload_models: Type.Optional(
          Type.Boolean({ description: 'Unload all models from VRAM/RAM' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/global_subgraphs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/global_subgraphs/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/history', tbValidator('json', HistoryManageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/history_v2',
    tbValidator(
      'query',
      Type.Object({
        max_items: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/history_v2/:prompt_id',
    tbValidator('param', Type.Object({ prompt_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/i18n', (c) => { throw new Error('Not implemented') })
  .post('/api/interrupt', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/job/:job_id/status',
    tbValidator('param', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        workflow_id: Type.Optional(Type.String()),
        output_type: Type.Optional(
          Type.Union([
            Type.Literal('image'),
            Type.Literal('video'),
            Type.Literal('audio'),
            Type.Literal('3d'),
          ]),
        ),
        sort_by: Type.Optional(
          Type.Union([Type.Literal('create_time'), Type.Literal('execution_time')], {
            default: 'create_time',
          }),
        ),
        sort_order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        after: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id',
    tbValidator('param', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        short_link: Type.Optional(
          Type.Union([Type.Literal('ephemeral_tool_chain'), Type.Literal('default')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id/assets',
    tbValidator('param', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:job_id/cancel',
    tbValidator('param', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/jobs/cancel', tbValidator('json', JobsCancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/node_replacements', (c) => { throw new Error('Not implemented') })
  .get('/api/object_info', (c) => { throw new Error('Not implemented') })
  .get('/api/prompt', (c) => { throw new Error('Not implemented') })
  .post('/api/prompt', tbValidator('json', PromptRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/queue', (c) => { throw new Error('Not implemented') })
  .post('/api/queue', tbValidator('json', QueueManageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/settings', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings',
    tbValidator('json', Type.Any({ description: 'Settings to update as key-value pairs' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Any({ description: 'New value for the setting' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/system_stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tags',
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('count_desc'), Type.Literal('name_asc')], {
            default: 'count_desc',
          }),
        ),
        include_zero: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_public: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    tbValidator(
      'query',
      Type.Object({
        task_name: Type.Optional(Type.String()),
        idempotency_key: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        created_after: Type.Optional(Type.String({ format: 'date-time' })),
        created_before: Type.Optional(Type.String({ format: 'date-time' })),
        sort_order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:task_id',
    tbValidator('param', Type.Object({ task_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/image',
    tbValidator(
      'form',
      Type.Object({
        image: Type.String({ description: 'The image file to upload' }),
        overwrite: Type.Optional(
          Type.String({ description: 'Whether to overwrite existing file (true/false)' }),
        ),
        subfolder: Type.Optional(Type.String({ description: 'Optional subfolder path' })),
        type: Type.Optional(Type.String({ description: 'Upload type (defaults to "output")' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/mask',
    tbValidator(
      'form',
      Type.Object({
        image: Type.String({ description: 'The mask image file to upload' }),
        original_ref: Type.String({
          description: 'JSON string containing reference to the original image',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/userdata',
    tbValidator(
      'query',
      Type.Object({
        dir: Type.Optional(Type.String()),
        recurse: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        split: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        full_info: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/userdata/:file', tbValidator('param', Type.Object({ file: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/userdata/:file',
    tbValidator('param', Type.Object({ file: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        overwrite: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'true' }),
        ),
        full_info: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/userdata/:file',
    tbValidator('param', Type.Object({ file: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/userdata/:file/move/:dest',
    tbValidator('param', Type.Object({ file: Type.String(), dest: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        overwrite: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'true' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/userdata/:file/publish',
    tbValidator('param', Type.Object({ file: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/userdata/:file/publish',
    tbValidator('param', Type.Object({ file: Type.String() })),
    tbValidator('json', PublishWorkflowAssetsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/vhs/queryvideo',
    tbValidator('query', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/view',
    tbValidator(
      'query',
      Type.Object({
        filename: Type.String({ examples: ['ComfyUI_00004_.png'] }),
        subfolder: Type.Optional(Type.String({ examples: ['tests/foo/bar'] })),
        type: Type.Optional(Type.String({ examples: ['output'] })),
        fullpath: Type.Optional(Type.String()),
        format: Type.Optional(Type.String()),
        frame_rate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        workflow: Type.Optional(Type.String()),
        timestamp: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        channel: Type.Optional(Type.String({ examples: ['rgb'] })),
        res: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 64,
                () => 'must be >= 64',
              ),
              (value) => Number(value) <= 1024,
              () => 'must be <= 1024',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/workflow_templates', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/workflows',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
        default_view: Type.Optional(Type.Union([Type.Literal('workflow'), Type.Literal('app')])),
        sort: Type.Optional(
          Type.Union(
            [Type.Literal('create_time'), Type.Literal('update_time'), Type.Literal('name')],
            { default: 'create_time' },
          ),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/workflows', tbValidator('json', CreateWorkflowRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/workflows/:workflow_id',
    tbValidator('param', Type.Object({ workflow_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/workflows/:workflow_id',
    tbValidator('param', Type.Object({ workflow_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/workflows/:workflow_id',
    tbValidator('param', Type.Object({ workflow_id: Type.String() })),
    tbValidator('json', UpdateWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/:workflow_id/content',
    tbValidator('param', Type.Object({ workflow_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/fork',
    tbValidator('param', Type.Object({ workflow_id: Type.String() })),
    tbValidator('json', ForkWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/versions',
    tbValidator('param', Type.Object({ workflow_id: Type.String() })),
    tbValidator('json', CreateWorkflowVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/published/:share_id',
    tbValidator('param', Type.Object({ share_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
