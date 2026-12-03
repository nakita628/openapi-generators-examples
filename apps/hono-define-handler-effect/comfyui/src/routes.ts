import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AssetSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the asset was created' }),
  display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Display name of the asset. Mirrors name for backwards compatibility.',
    }),
  ),
  hash: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^blake3:[a-f0-9]{64}$/)).annotate({
      description: 'Blake3 hash of the asset content.',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the asset',
  }),
  is_immutable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this asset is immutable (cannot be modified or deleted)',
    }),
  ),
  job_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'ID of the job that created this asset, if available',
    }),
  ),
  last_access_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the asset was last accessed' }),
  ),
  loader_path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'System-managed metadata from download sources (HuggingFace, CivitAI, etc.) - read-only, not user-modifiable',
      readOnly: true,
    }),
  ),
  mime_type: Schema.optionalKey(Schema.String.annotate({ description: 'MIME type of the asset' })),
  name: Schema.String.annotate({ description: 'Name of the asset file' }),
  preview_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'ID of the preview asset if available',
    }),
  ),
  preview_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL for asset preview/thumbnail',
    }),
  ),
  short_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Durable, owner-gated short link to this asset's content (relative `/api/s/{id}` path). Stable across the underlying signed URL's expiry — resolving it re-mints a fresh signed URL on every request — so it is safe to persist or share into chat, unlike `preview_url`. Only the minting user can resolve it. Omitted when the short-link surface is disabled or the asset has no resolvable content hash.",
    }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Size of the asset in bytes' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Tags associated with the asset' }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the asset was last updated' }),
  user_metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Custom user metadata for the asset' }),
  ),
}).annotate({
  description: 'Represents a user-owned asset (image, video, or other generated output).',
})

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const AssetCreatedSchema = (() => {
  const M0 = AssetSchema
  const M1 = Schema.Struct({
    created_new: Schema.Boolean.annotate({
      description: 'Whether this was a new asset creation (true) or returned existing (false)',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Response returned when a new asset is successfully created.' })

export type AssetCreated = Schema.Schema.Type<typeof AssetCreatedSchema>

export const AssetInfoSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Asset identifier.' }),
  in_library: Schema.Boolean.annotate({
    description: 'Whether the caller already owns this asset.',
  }),
  model: Schema.Boolean.annotate({ description: 'Whether this asset is a model.' }),
  name: Schema.String,
  preview_url: Schema.String.annotate({ description: 'Signed URL for previewing the asset.' }),
  public: Schema.Boolean.annotate({
    description: 'Whether this is a public (platform-provided) asset.',
  }),
  storage_url: Schema.String,
}).annotate({ description: 'Lightweight asset reference used in workflow publishing payloads.' })

export type AssetInfo = Schema.Schema.Type<typeof AssetInfoSchema>

export const AssetTagHistogramResponseSchema = Schema.Struct({
  tag_counts: Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
    description: 'Map of tag names to their occurrence counts on matching assets',
    jsonSchemaExamples: [{ checkpoint: 32, lora: 193, vae: 6 }],
  }),
}).annotate({ description: 'Histogram of tag counts used for refining asset search results.' })

export type AssetTagHistogramResponse = Schema.Schema.Type<typeof AssetTagHistogramResponseSchema>

export const AssetUpdatedSchema = Schema.Struct({
  display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Display name of the asset. Mirrors name for backwards compatibility.',
    }),
  ),
  hash: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^blake3:[a-f0-9]{64}$/)).annotate({
      description: 'Blake3 hash of the asset content.',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Asset ID' }),
  job_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'ID of the job that created this asset, if available',
    }),
  ),
  loader_path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
    }),
  ),
  mime_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Updated MIME type of the asset' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Updated name of the asset' })),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Tags associated with the asset' }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the update' }),
  user_metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Updated custom metadata' }),
  ),
}).annotate({ description: 'Response returned when an existing asset is successfully updated.' })

export type AssetUpdated = Schema.Schema.Type<typeof AssetUpdatedSchema>

export const ChurnkeyAuthResponseSchema = Schema.Struct({
  auth_hash: Schema.String.annotate({
    description: 'Hex-encoded HMAC-SHA256(customer_id, CHURNKEY_HMAC_SECRET)',
  }),
  customer_id: Schema.String.annotate({ description: 'Stripe customer ID for the workspace' }),
  mode: Schema.Literals(['live', 'test', 'sandbox']).annotate({
    description: 'Churnkey environment matching the configured app',
  }),
}).annotate({
  description:
    "Credentials the Churnkey embed requires to launch the cancel flow.\n`auth_hash` is hex-encoded HMAC-SHA256 of `customer_id` signed with the\nserver's CHURNKEY_HMAC_SECRET; it is bound to that single customer ID\nand must not be reused for other customers.\n",
})

export type ChurnkeyAuthResponse = Schema.Schema.Type<typeof ChurnkeyAuthResponseSchema>

export const CreateWorkflowRequestSchema = Schema.Struct({
  default_view: Schema.optionalKey(
    Schema.Literals(['workflow', 'app']).annotate({ description: 'Default view mode' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the workflow' }),
  ),
  forked_from_workflow_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the source workflow if forked' }),
  ),
  forked_from_workflow_version_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the source workflow version if forked' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name for the workflow' }),
  ),
  workflow_json: Schema.Unknown.annotate({ description: 'The ComfyUI workflow JSON' }),
}).annotate({ description: 'Request body for creating a new saved workflow.' })

export type CreateWorkflowRequest = Schema.Schema.Type<typeof CreateWorkflowRequestSchema>

export const CreateWorkflowVersionRequestSchema = Schema.Struct({
  base_version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The version number this change is based on (for optimistic concurrency)',
  }),
  workflow_json: Schema.Unknown.annotate({ description: 'The updated ComfyUI workflow JSON' }),
}).annotate({ description: 'Request body for creating a new version of a saved workflow.' })

export type CreateWorkflowVersionRequest = Schema.Schema.Type<
  typeof CreateWorkflowVersionRequestSchema
>

export const DeployToCloudErrorSchema = Schema.Struct({
  error: Schema.Literals([
    'offline',
    'multiple_credentials',
    'invalid_api_key_format',
    'invalid_body',
    'missing_credentials',
    'unauthorized',
    'too_large',
    'too_many_bundles',
    'builder_rejected',
    'builder_unavailable',
    'builder_busy',
  ]),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable detail, present for invalid_body and builder_rejected.',
    }),
  ),
}).annotate({
  description:
    "Error body of local ComfyUI's /api/deploy/* routes. Branch on `error`, never on `message`.",
})

export type DeployToCloudError = Schema.Schema.Type<typeof DeployToCloudErrorSchema>

export const ErrorResponseSchema = Schema.Struct({
  code: Schema.String,
  details: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Optional open object carrying structured, machine-readable context about the error (e.g. offending field names, validation specifics). Absent for most errors; consumers must not assume any particular shape.',
    }),
  ),
  message: Schema.String,
}).annotate({
  description: 'Standard error response with a machine-readable code and human-readable message.',
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ExecutionErrorSchema = Schema.Struct({
  current_inputs: Schema.Unknown.annotate({
    description: 'Input values at time of failure (empty object if not available)',
  }),
  current_outputs: Schema.Unknown.annotate({
    description: 'Output values at time of failure (empty object if not available)',
  }),
  exception_message: Schema.String.annotate({ description: 'Human-readable error message' }),
  exception_type: Schema.String.annotate({
    description: 'Python exception type (e.g., "RuntimeError")',
  }),
  node_id: Schema.String.annotate({ description: 'ID of the node that failed' }),
  node_type: Schema.String.annotate({ description: 'Type name of the node (e.g., "KSampler")' }),
  traceback: Schema.Array(Schema.String).annotate({
    description: 'Array of traceback lines (empty array if not available)',
  }),
}).annotate({ description: 'Detailed execution error information from ComfyUI' })

export type ExecutionError = Schema.Schema.Type<typeof ExecutionErrorSchema>

export const FeedbackRequestSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The feedback content or message' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Additional metadata about the feedback' }),
  ),
  rating: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(5),
    ).annotate({ description: "User's rating of ComfyUI Cloud experience (1-5 stars)" }),
  ),
  type: Schema.Literals(['missing_nodes', 'general', 'missing_models']).annotate({
    description: 'Type of feedback being submitted',
  }),
}).annotate({ description: 'Request to submit user feedback' })

export type FeedbackRequest = Schema.Schema.Type<typeof FeedbackRequestSchema>

export const FeedbackResponseSchema = Schema.Struct({}).annotate({
  description: 'Response after submitting feedback',
})

export type FeedbackResponse = Schema.Schema.Type<typeof FeedbackResponseSchema>

export const ForkWorkflowRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name for the forked workflow' })),
  source_version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Version number to fork from',
  }),
}).annotate({
  description: "Request body for forking an existing workflow into the user's account.",
})

export type ForkWorkflowRequest = Schema.Schema.Type<typeof ForkWorkflowRequestSchema>

export const GetUserDataResponseFullFileSchema = Schema.Struct({
  modified: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'UNIX timestamp of the last modification in milliseconds.' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'File name or path relative to the user directory.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'File size in bytes.' }),
  ),
}).annotate({ description: 'Individual file entry within a full user data response.' })

export type GetUserDataResponseFullFile = Schema.Schema.Type<
  typeof GetUserDataResponseFullFileSchema
>

export const GetUserDataResponseFullSchema = Schema.Array(
  GetUserDataResponseFullFileSchema,
).annotate({
  description:
    'List of user data file entries (each with path, size, and modification time) returned when full_info=true.',
})

export type GetUserDataResponseFull = Schema.Schema.Type<typeof GetUserDataResponseFullSchema>

export const GlobalSubgraphDataSchema = Schema.Struct({
  data: Schema.String.annotate({ description: 'The full subgraph JSON data as a string' }),
  info: Schema.Struct({
    node_pack: Schema.String.annotate({
      description: 'The node pack/module that provides this subgraph',
    }),
  }).annotate({ description: 'Additional information about the subgraph' }),
  name: Schema.String.annotate({ description: 'Display name of the subgraph blueprint' }),
  source: Schema.String.annotate({
    description:
      'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
  }),
}).annotate({ description: 'Full data for a global subgraph blueprint' })

export type GlobalSubgraphData = Schema.Schema.Type<typeof GlobalSubgraphDataSchema>

export const GlobalSubgraphInfoSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full subgraph JSON data (may be empty in list view)',
    }),
  ),
  info: Schema.Struct({
    node_pack: Schema.String.annotate({
      description: 'The node pack/module that provides this subgraph',
    }),
  }).annotate({ description: 'Additional information about the subgraph' }),
  name: Schema.String.annotate({ description: 'Display name of the subgraph blueprint' }),
  source: Schema.String.annotate({
    description:
      'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
  }),
}).annotate({ description: 'Metadata for a global subgraph blueprint (without full data)' })

export type GlobalSubgraphInfo = Schema.Schema.Type<typeof GlobalSubgraphInfoSchema>

export const HistoryDetailEntrySchema = Schema.Struct({
  meta: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Metadata about the execution and nodes' }),
  ),
  outputs: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Output data from execution (generated images, files, etc.)',
    }),
  ),
  prompt: Schema.optionalKey(
    Schema.Struct({
      extra_data: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'Additional execution data' }),
      ),
      outputs_to_execute: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'Output nodes to execute' }),
      ),
      priority: Schema.optionalKey(Schema.Number.annotate({ description: 'Execution priority' })),
      prompt: Schema.optionalKey(Schema.Unknown.annotate({ description: 'The workflow nodes' })),
      prompt_id: Schema.optionalKey(Schema.String.annotate({ description: 'The prompt ID' })),
    }).annotate({ description: 'Full prompt execution data' }),
  ),
  status: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Execution status and timeline information' }),
  ),
}).annotate({ description: 'History entry with full prompt data' })

export type HistoryDetailEntry = Schema.Schema.Type<typeof HistoryDetailEntrySchema>

export const HistoryDetailResponseSchema = Schema.Record(
  Schema.String,
  HistoryDetailEntrySchema,
).annotate({
  description:
    'Detailed execution history response for a specific prompt.\nReturns a dictionary with prompt_id as key and full history data as value.\n',
})

export type HistoryDetailResponse = Schema.Schema.Type<typeof HistoryDetailResponseSchema>

export const HistoryEntrySchema = Schema.Struct({
  create_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Job creation timestamp (Unix timestamp in milliseconds)' }),
  ),
  meta: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Metadata about the execution and nodes' }),
  ),
  outputs: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Output data from execution (generated images, files, etc.)',
    }),
  ),
  prompt: Schema.optionalKey(
    Schema.Struct({
      extra_data: Schema.optionalKey(
        Schema.Unknown.annotate({
          description: 'Additional execution data (workflow removed from extra_pnginfo)',
        }),
      ),
      priority: Schema.optionalKey(Schema.Number.annotate({ description: 'Execution priority' })),
      prompt_id: Schema.optionalKey(Schema.String.annotate({ description: 'The prompt ID' })),
    }).annotate({ description: 'Filtered prompt execution data (lightweight format)' }),
  ),
  prompt_id: Schema.String.annotate({ description: 'Unique identifier for this prompt execution' }),
  status: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Execution status and timeline information' }),
  ),
  workflow_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'UUID identifying the workflow graph definition' }),
  ),
}).annotate({ description: 'History entry with prompt_id and execution data' })

export type HistoryEntry = Schema.Schema.Type<typeof HistoryEntrySchema>

export const HistoryManageRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    clear: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, clear all history for the authenticated user',
      }),
    ),
    delete: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Array of job IDs to delete from history',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['clear', 'delete'].includes(key)),
    ),
  )
  .annotate({ description: 'Request to manage history operations' })

export type HistoryManageRequest = Schema.Schema.Type<typeof HistoryManageRequestSchema>

export const HistoryResponseSchema = Schema.Struct({
  history: Schema.Array(HistoryEntrySchema).annotate({
    description: 'Array of history entries ordered by creation time (newest first)',
  }),
}).annotate({
  description:
    'Execution history response with history array.\nReturns an object with a "history" key containing an array of history entries.\nEach entry includes prompt_id as a property along with execution data.\n',
})

export type HistoryResponse = Schema.Schema.Type<typeof HistoryResponseSchema>

export const JobOutputAssetSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the asset was created' }),
  hash: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^blake3:[a-f0-9]{64}$/)).annotate({
      description: 'Blake3 hash of the asset content.',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the asset',
  }),
  mime_type: Schema.optionalKey(Schema.String.annotate({ description: 'MIME type of the asset' })),
  name: Schema.String.annotate({ description: 'Name of the asset file' }),
  node_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ID of the workflow node that produced this asset, if known',
    }),
  ),
  output_index: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: "Zero-based index of this asset within the node's output slot, if known",
    }),
  ),
  output_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Output slot key under the producing node (e.g. "images"), if known',
    }),
  ),
  preview_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Relative URL for asset preview/thumbnail' }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Size of the asset in bytes' }),
  ),
}).annotate({
  description:
    "An asset produced by a job, enriched with the per-output node context\n(`node_id`, `output_key`, `output_index`) correlated from the job's\nexecution outputs by content hash. The node-context fields are null\nwhen the asset cannot be matched to an output entry.\n",
})

export type JobOutputAsset = Schema.Schema.Type<typeof JobOutputAssetSchema>

export const PaginationInfoSchema = Schema.Struct({
  has_more: Schema.Boolean.annotate({
    description: 'Whether more items are available beyond this page',
  }),
  limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Items per page',
  }),
  next_cursor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque cursor for the next page. Pass this value as the `after`\nquery parameter on the next request. Empty or absent when there\nare no more results.\n',
    }),
  ),
  offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Current offset (0-based). Deprecated: use cursor-based pagination.',
    jsonSchemaDeprecated: true,
  }),
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Total number of items matching filters (may be 0 when using cursor pagination)',
  }),
}).annotate({
  description:
    'Pagination metadata included in list responses. Supports both legacy\noffset/limit pagination and cursor-based pagination. When cursor-based\npagination is used, `next_cursor` is the primary pagination token and\n`offset`/`total` may be zero.\n',
})

export type PaginationInfo = Schema.Schema.Type<typeof PaginationInfoSchema>

export const JobAssetsResponseSchema = Schema.Struct({
  assets: Schema.Array(JobOutputAssetSchema).annotate({
    description:
      "The job's output assets for the requested page (empty when the job produced none)",
  }),
  job_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the job these assets belong to',
  }),
  pagination: PaginationInfoSchema,
}).annotate({ description: 'Paginated list of the assets produced by a single job.' })

export type JobAssetsResponse = Schema.Schema.Type<typeof JobAssetsResponseSchema>

export const JobCancelResponseSchema = Schema.Struct({
  cancelled: Schema.Boolean.annotate({
    description:
      'True when a cancel event was successfully dispatched by this call.\nFalse when the job was already in a terminal or cancelling state,\nin which case the call is a no-op (still 200 — idempotent).\n',
  }),
}).annotate({
  description:
    'Response for POST /api/jobs/{job_id}/cancel. Returned on both fresh cancels and idempotent no-ops.',
})

export type JobCancelResponse = Schema.Schema.Type<typeof JobCancelResponseSchema>

export const JobDetailResponseSchema = Schema.Struct({
  create_time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Job creation timestamp (Unix timestamp in milliseconds)' }),
  execution_end_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
      }),
  ),
  execution_error: Schema.optionalKey(
    ExecutionErrorSchema.annotate({
      description:
        'Detailed execution error from ComfyUI (only for failed jobs with structured error data)',
    }),
  ),
  execution_meta: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Node-level execution metadata (only for terminal states)',
    }),
  ),
  execution_start_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Workflow execution start timestamp (Unix milliseconds, only present once execution has started)',
      }),
  ),
  execution_status: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'ComfyUI execution status and timeline (only for terminal states)',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique job identifier' }),
  outputs: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Full outputs object from ComfyUI (only for terminal states)',
    }),
  ),
  outputs_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of output files (omitted for non-terminal states)',
    }),
  ),
  preview_output: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Primary preview output (only for terminal states)' }),
  ),
  previewable_outputs_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
    }),
  ),
  status: Schema.Literals(['pending', 'in_progress', 'completed', 'failed', 'cancelled']).annotate({
    description: 'User-friendly job status',
  }),
  update_time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Last update timestamp (Unix timestamp in milliseconds)' }),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ID of the user that owns this job (see the `workspace_id`\ndescription above for why this is always the caller's own id\non a successful response).\n",
    }),
  ),
  workflow: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Full ComfyUI workflow (10-100KB, omitted if not available).\n\nSensitive credentials are redacted before the response is returned:\n`extra_data.api_key_comfy_org`, when present, is replaced with the\nliteral string `"[REDACTED]"`. The field is preserved (not removed)\nso existence checks still pass, but the value is not usable.\n',
    }),
  ),
  workflow_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'UUID identifying the workflow graph definition' }),
  ),
  workflow_version_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "UUID of the cloud workflow version this job is pinned to, if the\nsubmission carried one (see PromptRequest's workflow_version_id).\nAbsent for jobs submitted without that association, including\nevery job submitted through the public API v2 today.\n",
    }),
  ),
  workspace_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ID of the workspace that owns this job. A successful (200)\nresponse from this operation is only ever returned for the\ncaller's own job (see this operation's ownership-scoped\nquery), so this is always the caller's own workspace —\nconsumers that also need to correlate this job to its\nlive-progress broadcast channel (workspace+user scoped; see\nthe internal common/gateways/broadcast package) can use this\nvalue directly rather than resolving their own identity a\nsecond way.\n",
    }),
  ),
}).annotate({ description: 'Full job details including workflow and outputs' })

export type JobDetailResponse = Schema.Schema.Type<typeof JobDetailResponseSchema>

export const JobEntrySchema = Schema.Struct({
  create_time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Job creation timestamp (Unix timestamp in milliseconds)' }),
  execution_end_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
      }),
  ),
  execution_error: Schema.optionalKey(
    ExecutionErrorSchema.annotate({
      description:
        'Detailed execution error from ComfyUI (only for failed jobs with structured error data)',
    }),
  ),
  execution_start_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Workflow execution start timestamp (Unix milliseconds, only present for terminal states)',
      }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique job identifier' }),
  outputs_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of output files (omitted for non-terminal states)',
    }),
  ),
  preview_output: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Primary preview output (only present for terminal states)',
    }),
  ),
  previewable_outputs_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
    }),
  ),
  status: Schema.Literals(['pending', 'in_progress', 'completed', 'failed', 'cancelled']).annotate({
    description: 'User-friendly job status',
  }),
  workflow_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'UUID identifying the workflow graph definition' }),
  ),
}).annotate({
  description: 'Lightweight job data for list views (workflow and full outputs excluded)',
})

export type JobEntry = Schema.Schema.Type<typeof JobEntrySchema>

export const JobStatusResponseSchema = Schema.Struct({
  assigned_inference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The inference instance assigned to this job (if any)',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the job was created' }),
  error_message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Error message if the job failed' }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The job ID' }),
  last_state_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the job status was last changed' }),
  ),
  status: Schema.Literals([
    'waiting_to_dispatch',
    'pending',
    'in_progress',
    'completed',
    'error',
    'cancelled',
  ]).annotate({ description: 'Current job status' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the job was last updated' }),
}).annotate({ description: 'Job status information' })

export type JobStatusResponse = Schema.Schema.Type<typeof JobStatusResponseSchema>

export const JobsCancelRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    job_ids: Schema.Array(Schema.String.check(Schema.isUUID()))
      .check(Schema.isMinLength(1), Schema.isMaxLength(100))
      .annotate({ description: 'Job identifiers (UUIDs) to cancel.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['job_ids'].includes(key))))
  .annotate({ description: 'Request to cancel multiple jobs by ID.' })

export type JobsCancelRequest = Schema.Schema.Type<typeof JobsCancelRequestSchema>

export const JobsCancelResponseSchema = Schema.Struct({
  cancelled: Schema.Array(Schema.String).annotate({
    description:
      'Job IDs for which a cancel event was successfully dispatched by this\ncall. Jobs already in a terminal or cancelling state are idempotently\nskipped and will not appear here.\n',
  }),
}).annotate({ description: 'Response for POST /api/jobs/cancel.' })

export type JobsCancelResponse = Schema.Schema.Type<typeof JobsCancelResponseSchema>

export const JobsListResponseSchema = Schema.Struct({
  jobs: Schema.Array(JobEntrySchema).annotate({
    description: 'Array of jobs ordered by specified sort field',
  }),
  pagination: PaginationInfoSchema,
}).annotate({ description: 'Paginated list of jobs for the authenticated user.' })

export type JobsListResponse = Schema.Schema.Type<typeof JobsListResponseSchema>

export const ListAssetsResponseSchema = Schema.Struct({
  assets: Schema.Array(AssetSchema).annotate({ description: 'List of assets matching the query' }),
  has_more: Schema.Boolean.annotate({
    description: 'Whether more assets are available beyond this page',
  }),
  next_cursor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque cursor to pass as the `after` query parameter to fetch the\nnext page. Omitted from the response when there are no more results.\n',
    }),
  ),
  total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of assets matching the filters',
  }),
}).annotate({ description: 'Paginated list of assets belonging to the authenticated user.' })

export type ListAssetsResponse = Schema.Schema.Type<typeof ListAssetsResponseSchema>

export const TagInfoSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of assets using this tag',
  }),
  name: Schema.String.annotate({ description: 'Tag name' }),
}).annotate({ description: 'Metadata for a single tag that can be applied to assets.' })

export type TagInfo = Schema.Schema.Type<typeof TagInfoSchema>

export const ListTagsResponseSchema = Schema.Struct({
  has_more: Schema.Boolean.annotate({ description: 'Whether more tags are available' }),
  tags: Schema.Array(TagInfoSchema).annotate({ description: 'List of tags' }),
  total: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of tags' }),
}).annotate({ description: 'Paginated list of available asset tags.' })

export type ListTagsResponse = Schema.Schema.Type<typeof ListTagsResponseSchema>

export const ModelFileSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The filename of the model',
    jsonSchemaExamples: ['model.safetensors'],
  }),
  pathIndex: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Index of the path where this model is located',
    jsonSchemaExamples: [0],
  }),
  size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'File size in bytes',
    jsonSchemaExamples: [1048576],
  }),
}).annotate({ description: 'Represents a model file with metadata' })

export type ModelFile = Schema.Schema.Type<typeof ModelFileSchema>

export const ModelFolderSchema = Schema.Struct({
  folders: Schema.Array(Schema.String).annotate({
    description: 'List of paths where models of this type are stored',
    jsonSchemaExamples: [['checkpoints']],
  }),
  name: Schema.String.annotate({
    description: 'The name of the model folder',
    jsonSchemaExamples: ['checkpoints'],
  }),
}).annotate({ description: 'Represents a folder containing models' })

export type ModelFolder = Schema.Schema.Type<typeof ModelFolderSchema>

export const NodeInfoSchema = Schema.Struct({
  api_node: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this is an API node' }),
  ),
  category: Schema.optionalKey(Schema.String.annotate({ description: 'Category of the node' })),
  deprecated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the node is deprecated' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the node' }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the node' }),
  ),
  experimental: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the node is experimental' }),
  ),
  input: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Input specifications for the node' }),
  ),
  input_order: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'Order of inputs for display',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Internal name of the node' })),
  output: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Output types of the node' }),
  ),
  output_is_list: Schema.optionalKey(
    Schema.Array(Schema.Boolean).annotate({ description: 'Whether each output is a list' }),
  ),
  output_name: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Names of the outputs' }),
  ),
  output_node: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this is an output node' }),
  ),
  output_tooltips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Tooltips for outputs' }),
  ),
  python_module: Schema.optionalKey(
    Schema.String.annotate({ description: 'Python module implementing the node' }),
  ),
}).annotate({
  description: 'Metadata describing a single ComfyUI node type and its inputs/outputs.',
})

export type NodeInfo = Schema.Schema.Type<typeof NodeInfoSchema>

export const PromptErrorResponseSchema = Schema.Unknown.annotate({
  description: 'Error response for ComfyUI prompt execution.',
})

export type PromptErrorResponse = Schema.Schema.Type<typeof PromptErrorResponseSchema>

export const PromptInfoSchema = Schema.Struct({
  exec_info: Schema.optionalKey(
    Schema.Struct({
      queue_remaining: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of items remaining in the queue',
        }),
      ),
    }),
  ),
}).annotate({ description: 'Metadata about the currently running and queued prompts.' })

export type PromptInfo = Schema.Schema.Type<typeof PromptInfoSchema>

export const PromptRequestSchema = Schema.Struct({
  extra_data: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Extra data to be associated with the prompt' }),
  ),
  front: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, adds the prompt to the front of the queue' }),
  ),
  number: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Priority number for the queue (lower numbers have higher priority)',
    }),
  ),
  partial_execution_targets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of node names to execute' }),
  ),
  prompt: Schema.Unknown.annotate({ description: 'The workflow graph to execute' }),
  workflow_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UUID identifying the cloud workflow entity to associate with this job',
    }),
  ),
  workflow_metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Key/values echoed on the json websocket messages of this prompt that carry a `prompt_id`, so a client can tell which of its open workflows a message belongs to. Messages without a `prompt_id`, such as `status`, do not carry it, because a single socket serves every open workflow and such a message has no one owner. The server does not interpret the contents. Limited to 256 bytes serialised; a larger or non-object value is ignored. When this field is omitted, the server falls back to `{workflow_id: extra_data.extra_pnginfo.workflow.id}` if the submitted workflow carries an id, so a client that sends only the workflow gets the same messages. Note the `workflow_id` key a client typically sends here is the graph id from `extra_pnginfo.workflow.id`, which is not the same thing as the `workflow_id` field above.',
    }),
  ),
  workflow_version_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UUID identifying the workflow version to associate with this job',
    }),
  ),
}).annotate({ description: 'Request body for submitting a ComfyUI workflow prompt for execution.' })

export type PromptRequest = Schema.Schema.Type<typeof PromptRequestSchema>

export const PromptResponseSchema = Schema.Struct({
  node_errors: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Any errors in the nodes of the prompt' }),
  ),
  number: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Priority number in the queue' }),
  ),
  prompt_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the prompt execution',
    }),
  ),
}).annotate({ description: 'Response returned after successfully queuing a workflow prompt.' })

export type PromptResponse = Schema.Schema.Type<typeof PromptResponseSchema>

export const PublishWorkflowAssetsRequestSchema = Schema.Struct({
  asset_ids: Schema.Array(Schema.String).annotate({
    description: 'IDs of assets (inputs and models) to snapshot.',
  }),
}).annotate({ description: 'Request body for publishing workflow assets to the Hub.' })

export type PublishWorkflowAssetsRequest = Schema.Schema.Type<
  typeof PublishWorkflowAssetsRequestSchema
>

export const PublishedWorkflowDetailSchema = Schema.Struct({
  assets: Schema.Array(AssetInfoSchema).annotate({
    description: 'Published assets with their library status for the caller.',
  }),
  listed: Schema.Boolean,
  name: Schema.String.annotate({ description: 'Human-readable workflow name.' }),
  publish_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  share_id: Schema.String,
  workflow_id: Schema.String,
  workflow_json: Schema.Unknown.annotate({
    description: 'The workflow JSON content at publish time.',
  }),
}).annotate({ description: 'Full detail of a publicly published workflow on the Hub.' })

export type PublishedWorkflowDetail = Schema.Schema.Type<typeof PublishedWorkflowDetailSchema>

export const QueueInfoSchema = Schema.Struct({
  queue_pending: Schema.optionalKey(
    Schema.Array(
      Schema.Array(Schema.Unknown)
        .check(Schema.isBetweenLength(5, 5))
        .annotate({
          description:
            'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
        }),
    ).annotate({
      description: 'Array of pending job items (ordered by creation time, oldest first)',
    }),
  ),
  queue_running: Schema.optionalKey(
    Schema.Array(
      Schema.Array(Schema.Unknown)
        .check(Schema.isBetweenLength(5, 5))
        .annotate({
          description:
            'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
        }),
    ).annotate({ description: 'Array of currently running job items' }),
  ),
}).annotate({ description: 'Queue information with pending and running jobs' })

export type QueueInfo = Schema.Schema.Type<typeof QueueInfoSchema>

export const QueueManageRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    clear: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'If true, clear all pending jobs from the queue' }),
    ),
    delete: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Array of job IDs to cancel; pending and running jobs transition to cancelled',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['clear', 'delete'].includes(key)),
    ),
  )
  .annotate({ description: 'Request to manage queue operations' })

export type QueueManageRequest = Schema.Schema.Type<typeof QueueManageRequestSchema>

export const QueueManageResponseSchema = Schema.Struct({
  cleared: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the queue was cleared' }),
  ),
  deleted: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of job IDs that were successfully cancelled',
    }),
  ),
}).annotate({ description: 'Response after a queue management action (delete or clear).' })

export type QueueManageResponse = Schema.Schema.Type<typeof QueueManageResponseSchema>

export const SystemStatsResponseSchema = Schema.Struct({
  devices: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Device name' }),
      type: Schema.String.annotate({ description: 'Device type' }),
      vram_free: Schema.optionalKey(Schema.Number.annotate({ description: 'Free VRAM in bytes' })),
      vram_total: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Total VRAM in bytes' }),
      ),
    }),
  ),
  system: Schema.Struct({
    argv: Schema.Array(Schema.String).annotate({ description: 'Command line arguments' }),
    cloud_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'Cloud ingest service version (commit hash)' }),
    ),
    comfyui_frontend_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'ComfyUI frontend version (commit hash or tag)' }),
    ),
    comfyui_version: Schema.String.annotate({ description: 'ComfyUI version' }),
    deploy_environment: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'How this ComfyUI instance is deployed (e.g. cloud, local-git, local-portable, local-desktop)',
      }),
    ),
    embedded_python: Schema.Boolean.annotate({ description: 'Whether using embedded Python' }),
    os: Schema.String.annotate({ description: 'Operating system' }),
    python_version: Schema.String.annotate({ description: 'Python version' }),
    pytorch_version: Schema.String.annotate({ description: 'PyTorch version' }),
    ram_free: Schema.Number.annotate({ description: 'Free RAM in bytes' }),
    ram_total: Schema.Number.annotate({ description: 'Total RAM in bytes' }),
    workflow_templates_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'Workflow templates version' }),
    ),
  }),
}).annotate({ description: 'System statistics response' })

export type SystemStatsResponse = Schema.Schema.Type<typeof SystemStatsResponseSchema>

export const TagsModificationResponseSchema = Schema.Struct({
  added: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags that were successfully added (for add operation)',
    }),
  ),
  already_present: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags that were already present (for add operation)',
    }),
  ),
  not_present: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags that were not present (for remove operation)',
    }),
  ),
  removed: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags that were successfully removed (for remove operation)',
    }),
  ),
  total_tags: Schema.Array(Schema.String).annotate({
    description: 'All tags on the asset after the operation',
  }),
}).annotate({ description: 'Response after adding, updating, or removing tags on an asset.' })

export type TagsModificationResponse = Schema.Schema.Type<typeof TagsModificationResponseSchema>

export const TaskEntrySchema = Schema.Struct({
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When task completed or failed (null if not finished)' }),
  ),
  create_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Task creation timestamp' }),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique task identifier' }),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When task execution started (null if not started)' }),
  ),
  status: Schema.Literals(['created', 'running', 'completed', 'failed']).annotate({
    description: 'Current task status',
  }),
  task_name: Schema.String.annotate({ description: 'Task type name (e.g., model_upload)' }),
}).annotate({ description: 'Task data for list views' })

export type TaskEntry = Schema.Schema.Type<typeof TaskEntrySchema>

export const TaskResponseSchema = Schema.Struct({
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When task completed or failed (null if not finished)' }),
  ),
  create_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Task creation timestamp' }),
  error_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message on failure (null if not failed)' }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique task identifier' }),
  idempotency_key: Schema.String.annotate({
    description: 'Caller-provided key for idempotent task creation',
  }),
  payload: Schema.Unknown.annotate({ description: 'Task input data' }),
  result: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Task output data (null if not completed)' }),
  ),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When task execution started (null if not started)' }),
  ),
  status: Schema.Literals(['created', 'running', 'completed', 'failed']).annotate({
    description: 'Current task status',
  }),
  task_name: Schema.String.annotate({ description: 'Task type name (e.g., model_upload)' }),
  update_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Task last update timestamp' }),
}).annotate({ description: 'Full task details including payload and result' })

export type TaskResponse = Schema.Schema.Type<typeof TaskResponseSchema>

export const TasksListResponseSchema = Schema.Struct({
  pagination: PaginationInfoSchema,
  tasks: Schema.Array(TaskEntrySchema).annotate({
    description: 'Array of tasks ordered by create_time',
  }),
}).annotate({ description: 'Paginated list of background tasks for the authenticated user.' })

export type TasksListResponse = Schema.Schema.Type<typeof TasksListResponseSchema>

export const UpdateWorkflowRequestSchema = Schema.Struct({
  default_view: Schema.optionalKey(
    Schema.Literals(['workflow', 'app']).annotate({ description: 'New default view mode' }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'New description' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'New display name' })),
}).annotate({ description: 'Request body for updating an existing saved workflow.' })

export type UpdateWorkflowRequest = Schema.Schema.Type<typeof UpdateWorkflowRequestSchema>

export const UserDataResponseFullSchema = Schema.Struct({
  modified: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'UNIX timestamp of the last modification in milliseconds.' }),
  ),
  path: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description: 'User data listing entry with file metadata (path, size, modification time).',
})

export type UserDataResponseFull = Schema.Schema.Type<typeof UserDataResponseFullSchema>

export const UserResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Firebase UID of the authenticated user' }),
  status: Schema.String.annotate({
    description: 'User status (always "active" for authenticated users)',
  }),
}).annotate({ description: 'User information response' })

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const WorkflowForkedFromSchema = Schema.Struct({
  workflow_id: Schema.optionalKey(Schema.String),
  workflow_version_id: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Reference to the parent workflow from which this workflow was forked.',
})

export type WorkflowForkedFrom = Schema.Schema.Type<typeof WorkflowForkedFromSchema>

export const WorkflowResponseSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_by: Schema.String,
  default_view: Schema.optionalKey(Schema.Literals(['workflow', 'app'])),
  description: Schema.optionalKey(Schema.String),
  forked_from: Schema.optionalKey(WorkflowForkedFromSchema),
  id: Schema.String,
  latest_version: Schema.Number.check(Schema.isInt()),
  name: Schema.optionalKey(Schema.String),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ description: 'Full workflow entity including metadata and version history.' })

export type WorkflowResponse = Schema.Schema.Type<typeof WorkflowResponseSchema>

export const WorkflowListResponseSchema = Schema.Struct({
  data: Schema.Array(WorkflowResponseSchema),
  pagination: PaginationInfoSchema,
}).annotate({ description: 'Paginated list of saved workflows.' })

export type WorkflowListResponse = Schema.Schema.Type<typeof WorkflowListResponseSchema>

export const WorkflowPublishInfoSchema = Schema.Struct({
  assets: Schema.Array(AssetInfoSchema).annotate({
    description: 'Published assets (inputs and models).',
  }),
  listed: Schema.Boolean,
  publish_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  share_id: Schema.String,
  workflow_id: Schema.String,
}).annotate({ description: 'Publishing metadata for a workflow shared to the Hub.' })

export type WorkflowPublishInfo = Schema.Schema.Type<typeof WorkflowPublishInfoSchema>

export const WorkflowVersionContentResponseSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_by: Schema.String,
  dependency_asset_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  id: Schema.String,
  version: Schema.Number.check(Schema.isInt()),
  workflow_json: Schema.Unknown,
}).annotate({ description: 'Full workflow version including the serialized workflow JSON.' })

export type WorkflowVersionContentResponse = Schema.Schema.Type<
  typeof WorkflowVersionContentResponseSchema
>

export const WorkflowVersionResponseSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_by: Schema.String,
  id: Schema.String,
  latest_version: Schema.Number.check(Schema.isInt()),
  version: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Metadata for a single workflow version.' })

export type WorkflowVersionResponse = Schema.Schema.Type<typeof WorkflowVersionResponseSchema>

export const ApiKeyAuthSecurityScheme = {
  description:
    "API key authentication. Keys are prefixed with 'comfyui-' and can be\ngenerated from user account settings. Example: 'comfyui-abc123...'\n",
  in: 'header',
  name: 'X-API-Key',
  type: 'apiKey',
}
export const BearerAuthSecurityScheme = {
  bearerFormat: 'JWT',
  description:
    'Firebase JWT token authentication. Obtain a token by authenticating\nwith Firebase and pass it in the Authorization header.\n',
  scheme: 'bearer',
  type: 'http',
}
export const CookieAuthSecurityScheme = {
  description:
    'Session cookie authentication. Set automatically after successful\nlogin via the /api/auth/session endpoint.\n',
  in: 'cookie',
  name: 'session',
  type: 'apiKey',
}

export const getApiAssetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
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
      sort: Schema.Literals(['name', 'created_at', 'updated_at', 'size', 'last_access_time']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('created_at')),
      ),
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
  response: Schema.toStandardSchemaV1(ListAssetsResponseSchema),
})

export const postApiAssetsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(AssetCreatedSchema),
})

export const getApiAssetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const putApiAssetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(AssetUpdatedSchema),
})

export const deleteApiAssetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getApiAssetsIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      disposition: Schema.Literals(['inline', 'attachment']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('attachment')),
      ),
    }),
  ),
})

export const postApiAssetsIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.Array(Schema.String)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'Tags to add to the asset' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagsModificationResponseSchema),
})

export const deleteApiAssetsIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.Array(Schema.String)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'Tags to remove from the asset' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagsModificationResponseSchema),
})

export const postApiAssetsFromHashHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
        Schema.String.annotate({ description: 'Display name for the asset reference (optional)' }),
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
  response: Schema.toStandardSchemaV1(AssetCreatedSchema),
})

export const headApiAssetsHashHashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      hash: Schema.String.check(Schema.isPattern(/^blake3:[a-f0-9]{64}$/)).annotate({
        jsonSchemaExamples: [
          'blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678',
        ],
      }),
    }),
  ),
})

export const postApiAssetsPruneHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      marked: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of assets marked as missing',
        }),
      ),
      status: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '"completed", or "cancelled" when a cancel stopped the prune part way; the assets it marked before that stay marked',
        }),
      ),
    }),
  ),
})

export const postApiAssetsSeedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roots: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Root folder paths to scan (if omitted, scans all)',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(Schema.String) })),
})

export const postApiAssetsSeedCancelHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(Schema.String) })),
})

export const getApiAssetsSeedStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Scan progress details (files scanned, total, status, etc.)',
    }),
  ),
})

export const getApiAssetsTagsRefineHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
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
  response: Schema.toStandardSchemaV1(AssetTagHistogramResponseSchema),
})

export const getApiBillingChurnkeyAuthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ChurnkeyAuthResponseSchema),
})

export const getApiDefaultWorkflowHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postApiDeployBundleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      bundle_id: Schema.String.check(Schema.isUUID()),
      expires_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the bundle stops being readable (24 hours after creation).',
      }),
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'The Create a Build wizard link that opens the bundle (/profile/builds/new?step=import&bundle=&workspace=&bundle_workspace=).',
      }),
      workspace_id: Schema.String.annotate({
        description: "The workspace the bundle belongs to (the credential's).",
      }),
    }),
  ),
})

export const getApiDeploySummaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      custom_nodes: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Custom node packages found in the custom_nodes folders',
      }),
      models: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Model files found across the model folders',
      }),
    }),
  ),
})

export const getApiEmbeddingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiExperimentModelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ModelFolderSchema)),
})

export const getApiExperimentModelsFolderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ folder: Schema.String.annotate({ jsonSchemaExamples: ['checkpoints'] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ModelFileSchema)),
})

export const getApiExtensionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({
      description: 'URL paths (relative to web root) of available extension JS files',
    }),
  ),
})

export const getApiFeaturesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      agent: Schema.optionalKey(
        Schema.Struct({
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Why the host failed or crashed. Present whenever set, in any state (including starting after a crash).',
            }),
          ),
          state: Schema.Literals(['starting', 'ready', 'failed']),
        }).annotate({
          description:
            'Local ComfyUI only: lifecycle of the optional local agent host. Present only when the agent is enabled.',
        }),
      ),
      deploy_to_cloud: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Local ComfyUI only: whether the UI should offer Deploy to Cloud. True when the server is not --offline and this installation has ever had a prompt queued by a non-browser client (a persistent marker in the user directory). A discovery hint only: it grants nothing, and the /api/deploy/* routes do not check it. Not settable with --feature-flag.',
        }),
      ),
      free_tier_balance: Schema.optionalKey(
        Schema.Struct({
          allowance: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total free jobs granted for the current period',
          }),
          remaining: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Free jobs remaining (allowance - used, floored at 0)',
          }),
          used: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Free jobs consumed so far',
          }),
        }).annotate({
          description:
            'Free-tier job allowance for an authenticated non-paid (FREE-tier) user in the rollout. Absent for paid users and unauthenticated requests. Synthesized from config before a grant row exists so a brand-new user still sees their full allowance.',
        }),
      ),
      max_upload_size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum upload size in bytes',
        }),
      ),
      server_boot_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Local ComfyUI only: a random id that is new on every server start. A client that reconnects and gets a different value knows the server restarted, so node definitions it loaded earlier may be stale. Not settable with --feature-flag.',
        }),
      ),
      supports_preview_metadata: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the server supports preview metadata' }),
      ),
    }),
  ),
})

export const postApiFeedbackHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FeedbackRequestSchema),
  response: Schema.toStandardSchemaV1(FeedbackResponseSchema),
})

export const getApiFilesMaskLayersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filename: Schema.String.annotate({ jsonSchemaExamples: ['abc123def456.png'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      mask: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Filename of the mask layer' }),
      ),
      paint: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Filename of the paint strokes layer',
        }),
      ),
      painted: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Filename of the painted image layer',
        }),
      ),
      painted_masked: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Filename of the final composite layer',
        }),
      ),
    }),
  ),
})

export const postApiFreeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      free_memory: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Run garbage collection and free cached memory' }),
      ),
      unload_models: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Unload all models from VRAM/RAM' }),
      ),
    }),
  ),
})

export const getApiGlobalSubgraphsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, GlobalSubgraphInfoSchema)),
})

export const getApiGlobalSubgraphsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GlobalSubgraphDataSchema),
})

export const postApiHistoryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(HistoryManageRequestSchema),
})

export const getApiHistoryV2Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(HistoryResponseSchema),
})

export const getApiHistoryV2PromptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ prompt_id: Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryDetailResponseSchema),
})

export const getApiI18nHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Nested map of locale to translation key-value pairs' }),
  ),
})

export const postApiInterruptHandler = defineHandler({})

export const getApiJobJobIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(JobStatusResponseSchema),
})

export const getApiJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobsListResponseSchema),
})

export const getApiJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      short_link: Schema.optionalKey(Schema.Literals(['ephemeral_tool_chain', 'default'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobDetailResponseSchema),
})

export const getApiJobsJobIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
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
  response: Schema.toStandardSchemaV1(JobAssetsResponseSchema),
})

export const postApiJobsJobIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(JobCancelResponseSchema),
})

export const postApiJobsCancelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(JobsCancelRequestSchema),
  response: Schema.toStandardSchemaV1(JobsCancelResponseSchema),
})

export const getApiNodeReplacementsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getApiObjectInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, NodeInfoSchema)),
})

export const getApiPromptHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PromptInfoSchema),
})

export const postApiPromptHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PromptRequestSchema),
  response: Schema.toStandardSchemaV1(PromptResponseSchema),
})

export const getApiQueueHandler = defineHandler({
  response: Schema.toStandardSchemaV1(QueueInfoSchema),
})

export const postApiQueueHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QueueManageRequestSchema),
  response: Schema.toStandardSchemaV1(QueueManageResponseSchema),
})

export const getApiSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'User settings as key-value pairs' }),
  ),
})

export const postApiSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Settings to update as key-value pairs' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Updated user settings' }),
  ),
})

export const getApiSettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.optionalKey(Schema.Unknown.annotate({ description: 'The setting value' })),
    }).annotate({ description: 'Setting value response' }),
  ),
})

export const postApiSettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'New value for the setting' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'The updated setting value' }),
      ),
    }).annotate({ description: 'Updated setting value response' }),
  ),
})

export const getApiSystemStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemStatsResponseSchema),
})

export const getApiTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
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
  response: Schema.toStandardSchemaV1(ListTagsResponseSchema),
})

export const getApiTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TasksListResponseSchema),
})

export const getApiTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(TaskResponseSchema),
})

export const postApiUploadImageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      image: Schema.instanceOf(File).annotate({ description: 'The image file to upload' }),
      overwrite: Schema.optionalKey(
        Schema.String.annotate({ description: 'Whether to overwrite existing file (true/false)' }),
      ),
      subfolder: Schema.optionalKey(
        Schema.String.annotate({ description: 'Optional subfolder path' }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({ description: 'Upload type (defaults to "output")' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filename of the uploaded image' }),
      ),
      subfolder: Schema.optionalKey(
        Schema.String.annotate({ description: 'Subfolder path where image was saved' }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({ description: 'Type of upload (e.g., "output")' }),
      ),
    }),
  ),
})

export const postApiUploadMaskHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      image: Schema.instanceOf(File).annotate({ description: 'The mask image file to upload' }),
      original_ref: Schema.String.annotate({
        description: 'JSON string containing reference to the original image',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filename of the uploaded mask' }),
      ),
      subfolder: Schema.optionalKey(
        Schema.String.annotate({ description: 'Subfolder path where mask was saved' }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({ description: 'Type of upload (e.g., "output")' }),
      ),
    }),
  ),
})

export const getApiUserHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const getApiUserdataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(GetUserDataResponseFullSchema),
})

export const getApiUserdataFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String })),
})

export const postApiUserdataFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      overwrite: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('true')),
      ),
      full_info: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserDataResponseFullSchema),
})

export const deleteApiUserdataFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String })),
})

export const postApiUserdataFileMoveDestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String, dest: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      overwrite: Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('true')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserDataResponseFullSchema),
})

export const getApiUserdataFilePublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String })),
  response: Schema.toStandardSchemaV1(WorkflowPublishInfoSchema),
})

export const postApiUserdataFilePublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String })),
  json: Schema.toStandardSchemaV1(PublishWorkflowAssetsRequestSchema),
  response: Schema.toStandardSchemaV1(WorkflowPublishInfoSchema),
})

export const getApiUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      migrated: Schema.Boolean.annotate({
        description: 'Whether user data has been migrated (always true in cloud)',
      }),
      storage: Schema.String.annotate({
        description: 'Where user data is stored (always "server" in cloud)',
      }),
    }),
  ),
})

export const getApiVhsQueryvideoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.Struct({
        duration: Schema.Number.annotate({ description: 'Duration in seconds' }),
        fps: Schema.Number.annotate({ description: 'Frames per second' }),
        frames: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total frame count' }),
        size: Schema.Array(Schema.Number.check(Schema.isInt()))
          .check(Schema.isBetweenLength(2, 2))
          .annotate({ description: '[width, height] in pixels' }),
      }).annotate({ description: 'Source video metadata' }),
    }),
  ),
})

export const getApiViewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getApiWorkflowTemplatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Empty object for workflow templates' }),
  ),
})

export const getApiWorkflowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(WorkflowListResponseSchema),
})

export const postApiWorkflowsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateWorkflowRequestSchema),
  response: Schema.toStandardSchemaV1(WorkflowResponseSchema),
})

export const getApiWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WorkflowResponseSchema),
})

export const deleteApiWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })),
})

export const patchApiWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateWorkflowRequestSchema),
  response: Schema.toStandardSchemaV1(WorkflowResponseSchema),
})

export const getApiWorkflowsWorkflowIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WorkflowVersionContentResponseSchema),
})

export const postApiWorkflowsWorkflowIdForkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ForkWorkflowRequestSchema),
  response: Schema.toStandardSchemaV1(WorkflowResponseSchema),
})

export const postApiWorkflowsWorkflowIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateWorkflowVersionRequestSchema),
  response: Schema.toStandardSchemaV1(WorkflowVersionResponseSchema),
})

export const getApiWorkflowsPublishedShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ share_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PublishedWorkflowDetailSchema),
})

export const getHealthHandler = defineHandler({})

export const getInternalFolderPathsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Array(Schema.Array(Schema.String))).annotate({
      description: 'Map of folder type name to list of path entries',
    }),
  ),
})

export const getInternalLogsHandler = defineHandler({})

export const getInternalLogsRawHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      entries: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            m: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
            t: Schema.optionalKey(Schema.Number.annotate({ description: 'Timestamp' })),
          }),
        ),
      ),
      size: Schema.optionalKey(
        Schema.Struct({
          cols: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
})

export const patchInternalLogsSubscribeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientId: Schema.String.annotate({ description: 'WebSocket client ID' }),
      enabled: Schema.Boolean.annotate({
        description: 'Enable or disable log streaming for this client',
      }),
    }),
  ),
})
