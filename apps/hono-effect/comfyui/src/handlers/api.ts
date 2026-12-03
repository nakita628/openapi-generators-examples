import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          exclude_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_all: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_any: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_none: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name_contains: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort: Schema.Literals([
            'name',
            'created_at',
            'updated_at',
            'size',
            'last_access_time',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at'))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          include_public: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          hash: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'The asset file to upload' }),
          hash: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(blake3|sha256):[a-f0-9]{64}$/)).annotate({
              description: 'Content hash of the file.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Optional asset ID for idempotent creation. If provided and asset exists, returns existing asset.',
            }),
          ),
          mime_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'MIME type of the asset (e.g., "image/png", "video/mp4")',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name for the asset' }),
          ),
          preview_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Optional preview asset ID. If not provided, images will use their own ID as preview.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON-encoded array of freeform tag strings, e.g. \'["models","checkpoint"]\'. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
            }),
          ),
          user_metadata: Schema.optionalKey(
            Schema.String.annotate({ description: 'Custom JSON metadata as a string' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/assets/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            mime_type: Schema.optionalKey(
              Schema.String.annotate({ description: 'Updated MIME type of the asset' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'New display name for the asset' }),
            ),
            preview_id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Updated preview asset ID',
              }),
            ),
            user_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({ description: 'Updated custom metadata' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => Object.keys(input).length >= 1)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/:id/content',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disposition: Schema.Literals(['inline', 'attachment']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('attachment')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/:id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Tags to add to the asset' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Tags to remove from the asset' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/from-hash',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hash: Schema.String.check(Schema.isPattern(/^blake3:[a-f0-9]{64}$/)).annotate({
            description: 'Blake3 content hash of the existing asset (blake3: prefix)',
          }),
          mime_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'MIME type of the asset (e.g., "image/png", "video/mp4")',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Display name for the asset reference (optional)',
            }),
          ),
          tags: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
            }),
          user_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Custom metadata for this asset reference' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/assets/hash/:hash',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hash: Schema.String.check(Schema.isPattern(/^blake3:[a-f0-9]{64}$/)).annotate({
            jsonSchemaExamples: [
              'blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/assets/prune', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/assets/seed',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roots: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Root folder paths to scan (if omitted, scans all)',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          exclude_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_all: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_any: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_none: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name_contains: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          include_public: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/billing/churnkey/auth', (c) => { throw new Error('Not implemented') })
  .get('/api/default_workflow', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/deploy/bundle',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ).annotate({ description: 'Optional label for the bundle.' }),
          ),
          workflow: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description: 'The workflow open in ComfyUI, sent as is.',
            }),
          ),
        }).annotate({ description: 'A JSON object; `{}` is valid. Null members count as absent.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ folder: Schema.String.annotate({ jsonSchemaExamples: ['checkpoints'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/extensions', (c) => { throw new Error('Not implemented') })
  .get('/api/features', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/feedback',
    sValidator('json', Schema.toStandardSchemaV1(FeedbackRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/files/mask-layers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String.annotate({ jsonSchemaExamples: ['abc123def456.png'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/free',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          free_memory: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Run garbage collection and free cached memory',
            }),
          ),
          unload_models: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Unload all models from VRAM/RAM' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/global_subgraphs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/global_subgraphs/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/history',
    sValidator('json', Schema.toStandardSchemaV1(HistoryManageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/history_v2',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_items: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/history_v2/:prompt_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ prompt_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/i18n', (c) => { throw new Error('Not implemented') })
  .post('/api/interrupt', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/job/:job_id/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          workflow_id: Schema.optionalKey(Schema.String),
          output_type: Schema.optionalKey(Schema.Literals(['image', 'video', 'audio', '3d'])),
          sort_by: Schema.Literals(['create_time', 'execution_time']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('create_time')),
          ),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          after: Schema.optionalKey(Schema.String),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          short_link: Schema.optionalKey(Schema.Literals(['ephemeral_tool_chain', 'default'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:job_id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/cancel',
    sValidator('json', Schema.toStandardSchemaV1(JobsCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/node_replacements', (c) => { throw new Error('Not implemented') })
  .get('/api/object_info', (c) => { throw new Error('Not implemented') })
  .get('/api/prompt', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/prompt',
    sValidator('json', Schema.toStandardSchemaV1(PromptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/queue', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/queue',
    sValidator('json', Schema.toStandardSchemaV1(QueueManageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'Settings to update as key-value pairs' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'New value for the setting' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/system_stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          order: Schema.Literals(['count_desc', 'name_asc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count_desc')),
          ),
          include_zero: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          include_public: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_name: Schema.optionalKey(Schema.String),
          idempotency_key: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          created_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/image',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image: Schema.instanceOf(File).annotate({ description: 'The image file to upload' }),
          overwrite: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Whether to overwrite existing file (true/false)',
            }),
          ),
          subfolder: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional subfolder path' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Upload type (defaults to "output")' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/mask',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image: Schema.instanceOf(File).annotate({ description: 'The mask image file to upload' }),
          original_ref: Schema.String.annotate({
            description: 'JSON string containing reference to the original image',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/userdata',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dir: Schema.optionalKey(Schema.String),
          recurse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          split: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          full_info: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/userdata/:file',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/userdata/:file',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          overwrite: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('true')),
          ),
          full_info: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/userdata/:file',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/userdata/:file/move/:dest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String, dest: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          overwrite: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('true')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/userdata/:file/publish',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/userdata/:file/publish',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PublishWorkflowAssetsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/vhs/queryvideo',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/view',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String.annotate({ jsonSchemaExamples: ['ComfyUI_00004_.png'] }),
          subfolder: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tests/foo/bar'] }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['output'] })),
          fullpath: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          frame_rate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          workflow: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1234567890] }),
          ),
          channel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['rgb'] })),
          res: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(64),
                Schema.isLessThanOrEqualTo(1024),
              )
              .annotate({ jsonSchemaExamples: [256] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/workflow_templates', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/workflows',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          name: Schema.optionalKey(Schema.String),
          default_view: Schema.optionalKey(Schema.Literals(['workflow', 'app'])),
          sort: Schema.Literals(['create_time', 'update_time', 'name']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('create_time')),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows',
    sValidator('json', Schema.toStandardSchemaV1(CreateWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/:workflow_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/workflows/:workflow_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/workflows/:workflow_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/:workflow_id/content',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/fork',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ForkWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateWorkflowVersionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/published/:share_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ share_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
