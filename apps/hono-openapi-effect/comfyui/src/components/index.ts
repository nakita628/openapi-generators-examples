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
})
  .annotate({
    description: 'Represents a user-owned asset (image, video, or other generated output).',
  })
  .annotate({ identifier: 'Asset' })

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
})()
  .annotate({ description: 'Response returned when a new asset is successfully created.' })
  .annotate({ identifier: 'AssetCreated' })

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
})
  .annotate({ description: 'Lightweight asset reference used in workflow publishing payloads.' })
  .annotate({ identifier: 'AssetInfo' })

export type AssetInfo = Schema.Schema.Type<typeof AssetInfoSchema>

export const AssetTagHistogramResponseSchema = Schema.Struct({
  tag_counts: Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
    description: 'Map of tag names to their occurrence counts on matching assets',
    jsonSchemaExamples: [{ checkpoint: 32, lora: 193, vae: 6 }],
  }),
})
  .annotate({ description: 'Histogram of tag counts used for refining asset search results.' })
  .annotate({ identifier: 'AssetTagHistogramResponse' })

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
})
  .annotate({ description: 'Response returned when an existing asset is successfully updated.' })
  .annotate({ identifier: 'AssetUpdated' })

export type AssetUpdated = Schema.Schema.Type<typeof AssetUpdatedSchema>

export const ChurnkeyAuthResponseSchema = Schema.Struct({
  auth_hash: Schema.String.annotate({
    description: 'Hex-encoded HMAC-SHA256(customer_id, CHURNKEY_HMAC_SECRET)',
  }),
  customer_id: Schema.String.annotate({ description: 'Stripe customer ID for the workspace' }),
  mode: Schema.Literals(['live', 'test', 'sandbox']).annotate({
    description: 'Churnkey environment matching the configured app',
  }),
})
  .annotate({
    description:
      "Credentials the Churnkey embed requires to launch the cancel flow.\n`auth_hash` is hex-encoded HMAC-SHA256 of `customer_id` signed with the\nserver's CHURNKEY_HMAC_SECRET; it is bound to that single customer ID\nand must not be reused for other customers.\n",
  })
  .annotate({ identifier: 'ChurnkeyAuthResponse' })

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
})
  .annotate({ description: 'Request body for creating a new saved workflow.' })
  .annotate({ identifier: 'CreateWorkflowRequest' })

export type CreateWorkflowRequest = Schema.Schema.Type<typeof CreateWorkflowRequestSchema>

export const CreateWorkflowVersionRequestSchema = Schema.Struct({
  base_version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The version number this change is based on (for optimistic concurrency)',
  }),
  workflow_json: Schema.Unknown.annotate({ description: 'The updated ComfyUI workflow JSON' }),
})
  .annotate({ description: 'Request body for creating a new version of a saved workflow.' })
  .annotate({ identifier: 'CreateWorkflowVersionRequest' })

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
})
  .annotate({
    description:
      "Error body of local ComfyUI's /api/deploy/* routes. Branch on `error`, never on `message`.",
  })
  .annotate({ identifier: 'DeployToCloudError' })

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
})
  .annotate({
    description: 'Standard error response with a machine-readable code and human-readable message.',
  })
  .annotate({ identifier: 'ErrorResponse' })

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
})
  .annotate({ description: 'Detailed execution error information from ComfyUI' })
  .annotate({ identifier: 'ExecutionError' })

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
})
  .annotate({ description: 'Request to submit user feedback' })
  .annotate({ identifier: 'FeedbackRequest' })

export type FeedbackRequest = Schema.Schema.Type<typeof FeedbackRequestSchema>

export const FeedbackResponseSchema = Schema.Struct({})
  .annotate({ description: 'Response after submitting feedback' })
  .annotate({ identifier: 'FeedbackResponse' })

export type FeedbackResponse = Schema.Schema.Type<typeof FeedbackResponseSchema>

export const ForkWorkflowRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name for the forked workflow' })),
  source_version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Version number to fork from',
  }),
})
  .annotate({
    description: "Request body for forking an existing workflow into the user's account.",
  })
  .annotate({ identifier: 'ForkWorkflowRequest' })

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
})
  .annotate({ description: 'Individual file entry within a full user data response.' })
  .annotate({ identifier: 'GetUserDataResponseFullFile' })

export type GetUserDataResponseFullFile = Schema.Schema.Type<
  typeof GetUserDataResponseFullFileSchema
>

export const GetUserDataResponseFullSchema = Schema.Array(GetUserDataResponseFullFileSchema)
  .annotate({
    description:
      'List of user data file entries (each with path, size, and modification time) returned when full_info=true.',
  })
  .annotate({ identifier: 'GetUserDataResponseFull' })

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
})
  .annotate({ description: 'Full data for a global subgraph blueprint' })
  .annotate({ identifier: 'GlobalSubgraphData' })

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
})
  .annotate({ description: 'Metadata for a global subgraph blueprint (without full data)' })
  .annotate({ identifier: 'GlobalSubgraphInfo' })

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
})
  .annotate({ description: 'History entry with full prompt data' })
  .annotate({ identifier: 'HistoryDetailEntry' })

export type HistoryDetailEntry = Schema.Schema.Type<typeof HistoryDetailEntrySchema>

export const HistoryDetailResponseSchema = Schema.Record(Schema.String, HistoryDetailEntrySchema)
  .annotate({
    description:
      'Detailed execution history response for a specific prompt.\nReturns a dictionary with prompt_id as key and full history data as value.\n',
  })
  .annotate({ identifier: 'HistoryDetailResponse' })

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
})
  .annotate({ description: 'History entry with prompt_id and execution data' })
  .annotate({ identifier: 'HistoryEntry' })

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
  .annotate({ identifier: 'HistoryManageRequest' })

export type HistoryManageRequest = Schema.Schema.Type<typeof HistoryManageRequestSchema>

export const HistoryResponseSchema = Schema.Struct({
  history: Schema.Array(HistoryEntrySchema).annotate({
    description: 'Array of history entries ordered by creation time (newest first)',
  }),
})
  .annotate({
    description:
      'Execution history response with history array.\nReturns an object with a "history" key containing an array of history entries.\nEach entry includes prompt_id as a property along with execution data.\n',
  })
  .annotate({ identifier: 'HistoryResponse' })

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
})
  .annotate({
    description:
      "An asset produced by a job, enriched with the per-output node context\n(`node_id`, `output_key`, `output_index`) correlated from the job's\nexecution outputs by content hash. The node-context fields are null\nwhen the asset cannot be matched to an output entry.\n",
  })
  .annotate({ identifier: 'JobOutputAsset' })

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
})
  .annotate({
    description:
      'Pagination metadata included in list responses. Supports both legacy\noffset/limit pagination and cursor-based pagination. When cursor-based\npagination is used, `next_cursor` is the primary pagination token and\n`offset`/`total` may be zero.\n',
  })
  .annotate({ identifier: 'PaginationInfo' })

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
})
  .annotate({ description: 'Paginated list of the assets produced by a single job.' })
  .annotate({ identifier: 'JobAssetsResponse' })

export type JobAssetsResponse = Schema.Schema.Type<typeof JobAssetsResponseSchema>

export const JobCancelResponseSchema = Schema.Struct({
  cancelled: Schema.Boolean.annotate({
    description:
      'True when a cancel event was successfully dispatched by this call.\nFalse when the job was already in a terminal or cancelling state,\nin which case the call is a no-op (still 200 — idempotent).\n',
  }),
})
  .annotate({
    description:
      'Response for POST /api/jobs/{job_id}/cancel. Returned on both fresh cancels and idempotent no-ops.',
  })
  .annotate({ identifier: 'JobCancelResponse' })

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
})
  .annotate({ description: 'Full job details including workflow and outputs' })
  .annotate({ identifier: 'JobDetailResponse' })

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
})
  .annotate({
    description: 'Lightweight job data for list views (workflow and full outputs excluded)',
  })
  .annotate({ identifier: 'JobEntry' })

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
})
  .annotate({ description: 'Job status information' })
  .annotate({ identifier: 'JobStatusResponse' })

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
  .annotate({ identifier: 'JobsCancelRequest' })

export type JobsCancelRequest = Schema.Schema.Type<typeof JobsCancelRequestSchema>

export const JobsCancelResponseSchema = Schema.Struct({
  cancelled: Schema.Array(Schema.String).annotate({
    description:
      'Job IDs for which a cancel event was successfully dispatched by this\ncall. Jobs already in a terminal or cancelling state are idempotently\nskipped and will not appear here.\n',
  }),
})
  .annotate({ description: 'Response for POST /api/jobs/cancel.' })
  .annotate({ identifier: 'JobsCancelResponse' })

export type JobsCancelResponse = Schema.Schema.Type<typeof JobsCancelResponseSchema>

export const JobsListResponseSchema = Schema.Struct({
  jobs: Schema.Array(JobEntrySchema).annotate({
    description: 'Array of jobs ordered by specified sort field',
  }),
  pagination: PaginationInfoSchema,
})
  .annotate({ description: 'Paginated list of jobs for the authenticated user.' })
  .annotate({ identifier: 'JobsListResponse' })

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
})
  .annotate({ description: 'Paginated list of assets belonging to the authenticated user.' })
  .annotate({ identifier: 'ListAssetsResponse' })

export type ListAssetsResponse = Schema.Schema.Type<typeof ListAssetsResponseSchema>

export const TagInfoSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of assets using this tag',
  }),
  name: Schema.String.annotate({ description: 'Tag name' }),
})
  .annotate({ description: 'Metadata for a single tag that can be applied to assets.' })
  .annotate({ identifier: 'TagInfo' })

export type TagInfo = Schema.Schema.Type<typeof TagInfoSchema>

export const ListTagsResponseSchema = Schema.Struct({
  has_more: Schema.Boolean.annotate({ description: 'Whether more tags are available' }),
  tags: Schema.Array(TagInfoSchema).annotate({ description: 'List of tags' }),
  total: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of tags' }),
})
  .annotate({ description: 'Paginated list of available asset tags.' })
  .annotate({ identifier: 'ListTagsResponse' })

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
})
  .annotate({ description: 'Represents a model file with metadata' })
  .annotate({ identifier: 'ModelFile' })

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
})
  .annotate({ description: 'Represents a folder containing models' })
  .annotate({ identifier: 'ModelFolder' })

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
})
  .annotate({
    description: 'Metadata describing a single ComfyUI node type and its inputs/outputs.',
  })
  .annotate({ identifier: 'NodeInfo' })

export type NodeInfo = Schema.Schema.Type<typeof NodeInfoSchema>

export const PromptErrorResponseSchema = Schema.Unknown.annotate({
  description: 'Error response for ComfyUI prompt execution.',
}).annotate({ identifier: 'PromptErrorResponse' })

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
})
  .annotate({ description: 'Metadata about the currently running and queued prompts.' })
  .annotate({ identifier: 'PromptInfo' })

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
})
  .annotate({ description: 'Request body for submitting a ComfyUI workflow prompt for execution.' })
  .annotate({ identifier: 'PromptRequest' })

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
})
  .annotate({ description: 'Response returned after successfully queuing a workflow prompt.' })
  .annotate({ identifier: 'PromptResponse' })

export type PromptResponse = Schema.Schema.Type<typeof PromptResponseSchema>

export const PublishWorkflowAssetsRequestSchema = Schema.Struct({
  asset_ids: Schema.Array(Schema.String).annotate({
    description: 'IDs of assets (inputs and models) to snapshot.',
  }),
})
  .annotate({ description: 'Request body for publishing workflow assets to the Hub.' })
  .annotate({ identifier: 'PublishWorkflowAssetsRequest' })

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
})
  .annotate({ description: 'Full detail of a publicly published workflow on the Hub.' })
  .annotate({ identifier: 'PublishedWorkflowDetail' })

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
})
  .annotate({ description: 'Queue information with pending and running jobs' })
  .annotate({ identifier: 'QueueInfo' })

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
  .annotate({ identifier: 'QueueManageRequest' })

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
})
  .annotate({ description: 'Response after a queue management action (delete or clear).' })
  .annotate({ identifier: 'QueueManageResponse' })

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
})
  .annotate({ description: 'System statistics response' })
  .annotate({ identifier: 'SystemStatsResponse' })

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
})
  .annotate({ description: 'Response after adding, updating, or removing tags on an asset.' })
  .annotate({ identifier: 'TagsModificationResponse' })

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
})
  .annotate({ description: 'Task data for list views' })
  .annotate({ identifier: 'TaskEntry' })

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
})
  .annotate({ description: 'Full task details including payload and result' })
  .annotate({ identifier: 'TaskResponse' })

export type TaskResponse = Schema.Schema.Type<typeof TaskResponseSchema>

export const TasksListResponseSchema = Schema.Struct({
  pagination: PaginationInfoSchema,
  tasks: Schema.Array(TaskEntrySchema).annotate({
    description: 'Array of tasks ordered by create_time',
  }),
})
  .annotate({ description: 'Paginated list of background tasks for the authenticated user.' })
  .annotate({ identifier: 'TasksListResponse' })

export type TasksListResponse = Schema.Schema.Type<typeof TasksListResponseSchema>

export const UpdateWorkflowRequestSchema = Schema.Struct({
  default_view: Schema.optionalKey(
    Schema.Literals(['workflow', 'app']).annotate({ description: 'New default view mode' }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'New description' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'New display name' })),
})
  .annotate({ description: 'Request body for updating an existing saved workflow.' })
  .annotate({ identifier: 'UpdateWorkflowRequest' })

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
})
  .annotate({
    description: 'User data listing entry with file metadata (path, size, modification time).',
  })
  .annotate({ identifier: 'UserDataResponseFull' })

export type UserDataResponseFull = Schema.Schema.Type<typeof UserDataResponseFullSchema>

export const UserResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Firebase UID of the authenticated user' }),
  status: Schema.String.annotate({
    description: 'User status (always "active" for authenticated users)',
  }),
})
  .annotate({ description: 'User information response' })
  .annotate({ identifier: 'UserResponse' })

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const WorkflowForkedFromSchema = Schema.Struct({
  workflow_id: Schema.optionalKey(Schema.String),
  workflow_version_id: Schema.optionalKey(Schema.String),
})
  .annotate({
    description: 'Reference to the parent workflow from which this workflow was forked.',
  })
  .annotate({ identifier: 'WorkflowForkedFrom' })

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
})
  .annotate({ description: 'Full workflow entity including metadata and version history.' })
  .annotate({ identifier: 'WorkflowResponse' })

export type WorkflowResponse = Schema.Schema.Type<typeof WorkflowResponseSchema>

export const WorkflowListResponseSchema = Schema.Struct({
  data: Schema.Array(WorkflowResponseSchema),
  pagination: PaginationInfoSchema,
})
  .annotate({ description: 'Paginated list of saved workflows.' })
  .annotate({ identifier: 'WorkflowListResponse' })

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
})
  .annotate({ description: 'Publishing metadata for a workflow shared to the Hub.' })
  .annotate({ identifier: 'WorkflowPublishInfo' })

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
})
  .annotate({ description: 'Full workflow version including the serialized workflow JSON.' })
  .annotate({ identifier: 'WorkflowVersionContentResponse' })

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
})
  .annotate({ description: 'Metadata for a single workflow version.' })
  .annotate({ identifier: 'WorkflowVersionResponse' })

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
