import * as z from 'zod'

export const AssetSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the asset was created' }),
    display_name: z
      .string()
      .nullable()
      .meta({ description: 'Display name of the asset. Mirrors name for backwards compatibility.' })
      .exactOptional(),
    hash: z
      .string()
      .regex(/^blake3:[a-f0-9]{64}$/)
      .meta({ description: 'Blake3 hash of the asset content.' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Unique identifier for the asset' }),
    is_immutable: z
      .boolean()
      .meta({ description: 'Whether this asset is immutable (cannot be modified or deleted)' })
      .exactOptional(),
    job_id: z
      .uuid()
      .nullable()
      .meta({ description: 'ID of the job that created this asset, if available' })
      .exactOptional(),
    last_access_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the asset was last accessed' })
      .exactOptional(),
    loader_path: z
      .string()
      .nullable()
      .meta({
        description:
          'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
      })
      .exactOptional(),
    metadata: z
      .any()
      .meta({
        description:
          'System-managed metadata from download sources (HuggingFace, CivitAI, etc.) - read-only, not user-modifiable',
        readOnly: true,
      })
      .exactOptional(),
    mime_type: z.string().meta({ description: 'MIME type of the asset' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the asset file' }),
    preview_id: z
      .uuid()
      .nullable()
      .meta({ description: 'ID of the preview asset if available' })
      .exactOptional(),
    preview_url: z.url().meta({ description: 'URL for asset preview/thumbnail' }).exactOptional(),
    short_url: z
      .string()
      .nullable()
      .meta({
        description:
          "Durable, owner-gated short link to this asset's content (relative `/api/s/{id}` path). Stable across the underlying signed URL's expiry — resolving it re-mints a fresh signed URL on every request — so it is safe to persist or share into chat, unlike `preview_url`. Only the minting user can resolve it. Omitted when the short-link surface is disabled or the asset has no resolvable content hash.",
      })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Size of the asset in bytes' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags associated with the asset' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the asset was last updated' }),
    user_metadata: z
      .any()
      .meta({ description: 'Custom user metadata for the asset' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a user-owned asset (image, video, or other generated output).' })
  .meta({ ref: 'Asset' })

export type Asset = z.infer<typeof AssetSchema>

export const AssetCreatedSchema = z
  .intersection(
    AssetSchema,
    z.object({
      created_new: z
        .boolean()
        .meta({
          description: 'Whether this was a new asset creation (true) or returned existing (false)',
        }),
    }),
  )
  .meta({ description: 'Response returned when a new asset is successfully created.' })
  .meta({ ref: 'AssetCreated' })

export type AssetCreated = z.infer<typeof AssetCreatedSchema>

export const AssetInfoSchema = z
  .object({
    id: z.string().meta({ description: 'Asset identifier.' }),
    in_library: z.boolean().meta({ description: 'Whether the caller already owns this asset.' }),
    model: z.boolean().meta({ description: 'Whether this asset is a model.' }),
    name: z.string(),
    preview_url: z.string().meta({ description: 'Signed URL for previewing the asset.' }),
    public: z
      .boolean()
      .meta({ description: 'Whether this is a public (platform-provided) asset.' }),
    storage_url: z.string(),
  })
  .meta({ description: 'Lightweight asset reference used in workflow publishing payloads.' })
  .meta({ ref: 'AssetInfo' })

export type AssetInfo = z.infer<typeof AssetInfoSchema>

export const AssetTagHistogramResponseSchema = z
  .object({
    tag_counts: z
      .record(z.string(), z.int())
      .meta({
        description: 'Map of tag names to their occurrence counts on matching assets',
        examples: [{ checkpoint: 32, lora: 193, vae: 6 }],
      }),
  })
  .meta({ description: 'Histogram of tag counts used for refining asset search results.' })
  .meta({ ref: 'AssetTagHistogramResponse' })

export type AssetTagHistogramResponse = z.infer<typeof AssetTagHistogramResponseSchema>

export const AssetUpdatedSchema = z
  .object({
    display_name: z
      .string()
      .nullable()
      .meta({ description: 'Display name of the asset. Mirrors name for backwards compatibility.' })
      .exactOptional(),
    hash: z
      .string()
      .regex(/^blake3:[a-f0-9]{64}$/)
      .meta({ description: 'Blake3 hash of the asset content.' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Asset ID' }),
    job_id: z
      .uuid()
      .nullable()
      .meta({ description: 'ID of the job that created this asset, if available' })
      .exactOptional(),
    loader_path: z
      .string()
      .nullable()
      .meta({
        description:
          'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
      })
      .exactOptional(),
    mime_type: z.string().meta({ description: 'Updated MIME type of the asset' }).exactOptional(),
    name: z.string().meta({ description: 'Updated name of the asset' }).exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags associated with the asset' })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ description: 'Timestamp of the update' }),
    user_metadata: z.any().meta({ description: 'Updated custom metadata' }).exactOptional(),
  })
  .meta({ description: 'Response returned when an existing asset is successfully updated.' })
  .meta({ ref: 'AssetUpdated' })

export type AssetUpdated = z.infer<typeof AssetUpdatedSchema>

export const ChurnkeyAuthResponseSchema = z
  .object({
    auth_hash: z
      .string()
      .meta({ description: 'Hex-encoded HMAC-SHA256(customer_id, CHURNKEY_HMAC_SECRET)' }),
    customer_id: z.string().meta({ description: 'Stripe customer ID for the workspace' }),
    mode: z
      .enum(['live', 'test', 'sandbox'])
      .meta({ description: 'Churnkey environment matching the configured app' }),
  })
  .meta({
    description:
      "Credentials the Churnkey embed requires to launch the cancel flow.\n`auth_hash` is hex-encoded HMAC-SHA256 of `customer_id` signed with the\nserver's CHURNKEY_HMAC_SECRET; it is bound to that single customer ID\nand must not be reused for other customers.\n",
  })
  .meta({ ref: 'ChurnkeyAuthResponse' })

export type ChurnkeyAuthResponse = z.infer<typeof ChurnkeyAuthResponseSchema>

export const CreateWorkflowRequestSchema = z
  .object({
    default_view: z
      .enum(['workflow', 'app'])
      .meta({ description: 'Default view mode' })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of the workflow' }).exactOptional(),
    forked_from_workflow_id: z
      .string()
      .meta({ description: 'ID of the source workflow if forked' })
      .exactOptional(),
    forked_from_workflow_version_id: z
      .string()
      .meta({ description: 'ID of the source workflow version if forked' })
      .exactOptional(),
    name: z.string().meta({ description: 'Display name for the workflow' }).exactOptional(),
    workflow_json: z.any().meta({ description: 'The ComfyUI workflow JSON' }),
  })
  .meta({ description: 'Request body for creating a new saved workflow.' })
  .meta({ ref: 'CreateWorkflowRequest' })

export type CreateWorkflowRequest = z.infer<typeof CreateWorkflowRequestSchema>

export const CreateWorkflowVersionRequestSchema = z
  .object({
    base_version: z
      .int()
      .meta({
        description: 'The version number this change is based on (for optimistic concurrency)',
      }),
    workflow_json: z.any().meta({ description: 'The updated ComfyUI workflow JSON' }),
  })
  .meta({ description: 'Request body for creating a new version of a saved workflow.' })
  .meta({ ref: 'CreateWorkflowVersionRequest' })

export type CreateWorkflowVersionRequest = z.infer<typeof CreateWorkflowVersionRequestSchema>

export const DeployToCloudErrorSchema = z
  .object({
    error: z.enum([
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
    message: z
      .string()
      .meta({
        description: 'Human-readable detail, present for invalid_body and builder_rejected.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Error body of local ComfyUI's /api/deploy/* routes. Branch on `error`, never on `message`.",
  })
  .meta({ ref: 'DeployToCloudError' })

export type DeployToCloudError = z.infer<typeof DeployToCloudErrorSchema>

export const ErrorResponseSchema = z
  .object({
    code: z.string(),
    details: z
      .any()
      .meta({
        description:
          'Optional open object carrying structured, machine-readable context about the error (e.g. offending field names, validation specifics). Absent for most errors; consumers must not assume any particular shape.',
      })
      .exactOptional(),
    message: z.string(),
  })
  .meta({
    description: 'Standard error response with a machine-readable code and human-readable message.',
  })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const ExecutionErrorSchema = z
  .object({
    current_inputs: z
      .any()
      .meta({ description: 'Input values at time of failure (empty object if not available)' }),
    current_outputs: z
      .any()
      .meta({ description: 'Output values at time of failure (empty object if not available)' }),
    exception_message: z.string().meta({ description: 'Human-readable error message' }),
    exception_type: z
      .string()
      .meta({ description: 'Python exception type (e.g., "RuntimeError")' }),
    node_id: z.string().meta({ description: 'ID of the node that failed' }),
    node_type: z.string().meta({ description: 'Type name of the node (e.g., "KSampler")' }),
    traceback: z
      .array(z.string())
      .meta({ description: 'Array of traceback lines (empty array if not available)' }),
  })
  .meta({ description: 'Detailed execution error information from ComfyUI' })
  .meta({ ref: 'ExecutionError' })

export type ExecutionError = z.infer<typeof ExecutionErrorSchema>

export const FeedbackRequestSchema = z
  .object({
    content: z.string().meta({ description: 'The feedback content or message' }).exactOptional(),
    metadata: z
      .any()
      .meta({ description: 'Additional metadata about the feedback' })
      .exactOptional(),
    rating: z
      .int()
      .min(1)
      .max(5)
      .meta({ description: "User's rating of ComfyUI Cloud experience (1-5 stars)" })
      .exactOptional(),
    type: z
      .enum(['missing_nodes', 'general', 'missing_models'])
      .meta({ description: 'Type of feedback being submitted' }),
  })
  .meta({ description: 'Request to submit user feedback' })
  .meta({ ref: 'FeedbackRequest' })

export type FeedbackRequest = z.infer<typeof FeedbackRequestSchema>

export const FeedbackResponseSchema = z
  .object({})
  .meta({ description: 'Response after submitting feedback' })
  .meta({ ref: 'FeedbackResponse' })

export type FeedbackResponse = z.infer<typeof FeedbackResponseSchema>

export const ForkWorkflowRequestSchema = z
  .object({
    name: z.string().meta({ description: 'Name for the forked workflow' }).exactOptional(),
    source_version: z.int().meta({ description: 'Version number to fork from' }),
  })
  .meta({ description: "Request body for forking an existing workflow into the user's account." })
  .meta({ ref: 'ForkWorkflowRequest' })

export type ForkWorkflowRequest = z.infer<typeof ForkWorkflowRequestSchema>

export const GetUserDataResponseFullFileSchema = z
  .object({
    modified: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'UNIX timestamp of the last modification in milliseconds.' })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'File name or path relative to the user directory.' })
      .exactOptional(),
    size: z.int().meta({ description: 'File size in bytes.' }).exactOptional(),
  })
  .meta({ description: 'Individual file entry within a full user data response.' })
  .meta({ ref: 'GetUserDataResponseFullFile' })

export type GetUserDataResponseFullFile = z.infer<typeof GetUserDataResponseFullFileSchema>

export const GetUserDataResponseFullSchema = z
  .array(GetUserDataResponseFullFileSchema)
  .meta({
    description:
      'List of user data file entries (each with path, size, and modification time) returned when full_info=true.',
  })
  .meta({ ref: 'GetUserDataResponseFull' })

export type GetUserDataResponseFull = z.infer<typeof GetUserDataResponseFullSchema>

export const GlobalSubgraphDataSchema = z
  .object({
    data: z.string().meta({ description: 'The full subgraph JSON data as a string' }),
    info: z
      .object({
        node_pack: z
          .string()
          .meta({ description: 'The node pack/module that provides this subgraph' }),
      })
      .meta({ description: 'Additional information about the subgraph' }),
    name: z.string().meta({ description: 'Display name of the subgraph blueprint' }),
    source: z
      .string()
      .meta({
        description:
          'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
      }),
  })
  .meta({ description: 'Full data for a global subgraph blueprint' })
  .meta({ ref: 'GlobalSubgraphData' })

export type GlobalSubgraphData = z.infer<typeof GlobalSubgraphDataSchema>

export const GlobalSubgraphInfoSchema = z
  .object({
    data: z
      .string()
      .meta({ description: 'The full subgraph JSON data (may be empty in list view)' })
      .exactOptional(),
    info: z
      .object({
        node_pack: z
          .string()
          .meta({ description: 'The node pack/module that provides this subgraph' }),
      })
      .meta({ description: 'Additional information about the subgraph' }),
    name: z.string().meta({ description: 'Display name of the subgraph blueprint' }),
    source: z
      .string()
      .meta({
        description:
          'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
      }),
  })
  .meta({ description: 'Metadata for a global subgraph blueprint (without full data)' })
  .meta({ ref: 'GlobalSubgraphInfo' })

export type GlobalSubgraphInfo = z.infer<typeof GlobalSubgraphInfoSchema>

export const HistoryDetailEntrySchema = z
  .object({
    meta: z.any().meta({ description: 'Metadata about the execution and nodes' }).exactOptional(),
    outputs: z
      .any()
      .meta({ description: 'Output data from execution (generated images, files, etc.)' })
      .exactOptional(),
    prompt: z
      .object({
        extra_data: z.any().meta({ description: 'Additional execution data' }).exactOptional(),
        outputs_to_execute: z
          .array(z.string())
          .meta({ description: 'Output nodes to execute' })
          .exactOptional(),
        priority: z.number().meta({ description: 'Execution priority' }).exactOptional(),
        prompt: z.any().meta({ description: 'The workflow nodes' }).exactOptional(),
        prompt_id: z.string().meta({ description: 'The prompt ID' }).exactOptional(),
      })
      .meta({ description: 'Full prompt execution data' })
      .exactOptional(),
    status: z
      .any()
      .meta({ description: 'Execution status and timeline information' })
      .exactOptional(),
  })
  .meta({ description: 'History entry with full prompt data' })
  .meta({ ref: 'HistoryDetailEntry' })

export type HistoryDetailEntry = z.infer<typeof HistoryDetailEntrySchema>

export const HistoryDetailResponseSchema = z
  .record(z.string(), HistoryDetailEntrySchema)
  .meta({
    description:
      'Detailed execution history response for a specific prompt.\nReturns a dictionary with prompt_id as key and full history data as value.\n',
  })
  .meta({ ref: 'HistoryDetailResponse' })

export type HistoryDetailResponse = z.infer<typeof HistoryDetailResponseSchema>

export const HistoryEntrySchema = z
  .object({
    create_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Job creation timestamp (Unix timestamp in milliseconds)' })
      .exactOptional(),
    meta: z.any().meta({ description: 'Metadata about the execution and nodes' }).exactOptional(),
    outputs: z
      .any()
      .meta({ description: 'Output data from execution (generated images, files, etc.)' })
      .exactOptional(),
    prompt: z
      .object({
        extra_data: z
          .any()
          .meta({ description: 'Additional execution data (workflow removed from extra_pnginfo)' })
          .exactOptional(),
        priority: z.number().meta({ description: 'Execution priority' }).exactOptional(),
        prompt_id: z.string().meta({ description: 'The prompt ID' }).exactOptional(),
      })
      .meta({ description: 'Filtered prompt execution data (lightweight format)' })
      .exactOptional(),
    prompt_id: z.string().meta({ description: 'Unique identifier for this prompt execution' }),
    status: z
      .any()
      .meta({ description: 'Execution status and timeline information' })
      .exactOptional(),
    workflow_id: z
      .string()
      .meta({ description: 'UUID identifying the workflow graph definition' })
      .exactOptional(),
  })
  .meta({ description: 'History entry with prompt_id and execution data' })
  .meta({ ref: 'HistoryEntry' })

export type HistoryEntry = z.infer<typeof HistoryEntrySchema>

export const HistoryManageRequestSchema = z
  .strictObject({
    clear: z
      .boolean()
      .meta({ description: 'If true, clear all history for the authenticated user' })
      .exactOptional(),
    delete: z
      .array(z.string())
      .meta({ description: 'Array of job IDs to delete from history' })
      .exactOptional(),
  })
  .meta({ description: 'Request to manage history operations' })
  .meta({ ref: 'HistoryManageRequest' })

export type HistoryManageRequest = z.infer<typeof HistoryManageRequestSchema>

export const HistoryResponseSchema = z
  .object({
    history: z
      .array(HistoryEntrySchema)
      .meta({ description: 'Array of history entries ordered by creation time (newest first)' }),
  })
  .meta({
    description:
      'Execution history response with history array.\nReturns an object with a "history" key containing an array of history entries.\nEach entry includes prompt_id as a property along with execution data.\n',
  })
  .meta({ ref: 'HistoryResponse' })

export type HistoryResponse = z.infer<typeof HistoryResponseSchema>

export const JobOutputAssetSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the asset was created' }),
    hash: z
      .string()
      .regex(/^blake3:[a-f0-9]{64}$/)
      .meta({ description: 'Blake3 hash of the asset content.' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Unique identifier for the asset' }),
    mime_type: z.string().meta({ description: 'MIME type of the asset' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the asset file' }),
    node_id: z
      .string()
      .nullable()
      .meta({ description: 'ID of the workflow node that produced this asset, if known' })
      .exactOptional(),
    output_index: z
      .int()
      .nullable()
      .meta({
        description: "Zero-based index of this asset within the node's output slot, if known",
      })
      .exactOptional(),
    output_key: z
      .string()
      .nullable()
      .meta({ description: 'Output slot key under the producing node (e.g. "images"), if known' })
      .exactOptional(),
    preview_url: z
      .string()
      .meta({ description: 'Relative URL for asset preview/thumbnail' })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Size of the asset in bytes' })
      .exactOptional(),
  })
  .meta({
    description:
      "An asset produced by a job, enriched with the per-output node context\n(`node_id`, `output_key`, `output_index`) correlated from the job's\nexecution outputs by content hash. The node-context fields are null\nwhen the asset cannot be matched to an output entry.\n",
  })
  .meta({ ref: 'JobOutputAsset' })

export type JobOutputAsset = z.infer<typeof JobOutputAssetSchema>

export const PaginationInfoSchema = z
  .object({
    has_more: z
      .boolean()
      .meta({ description: 'Whether more items are available beyond this page' }),
    limit: z.int().min(1).meta({ description: 'Items per page' }),
    next_cursor: z
      .string()
      .meta({
        description:
          'Opaque cursor for the next page. Pass this value as the `after`\nquery parameter on the next request. Empty or absent when there\nare no more results.\n',
      })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .meta({
        description: 'Current offset (0-based). Deprecated: use cursor-based pagination.',
        deprecated: true,
      }),
    total: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of items matching filters (may be 0 when using cursor pagination)',
      }),
  })
  .meta({
    description:
      'Pagination metadata included in list responses. Supports both legacy\noffset/limit pagination and cursor-based pagination. When cursor-based\npagination is used, `next_cursor` is the primary pagination token and\n`offset`/`total` may be zero.\n',
  })
  .meta({ ref: 'PaginationInfo' })

export type PaginationInfo = z.infer<typeof PaginationInfoSchema>

export const JobAssetsResponseSchema = z
  .object({
    assets: z
      .array(JobOutputAssetSchema)
      .meta({
        description:
          "The job's output assets for the requested page (empty when the job produced none)",
      }),
    job_id: z.uuid().meta({ description: 'ID of the job these assets belong to' }),
    pagination: PaginationInfoSchema,
  })
  .meta({ description: 'Paginated list of the assets produced by a single job.' })
  .meta({ ref: 'JobAssetsResponse' })

export type JobAssetsResponse = z.infer<typeof JobAssetsResponseSchema>

export const JobCancelResponseSchema = z
  .object({
    cancelled: z
      .boolean()
      .meta({
        description:
          'True when a cancel event was successfully dispatched by this call.\nFalse when the job was already in a terminal or cancelling state,\nin which case the call is a no-op (still 200 — idempotent).\n',
      }),
  })
  .meta({
    description:
      'Response for POST /api/jobs/{job_id}/cancel. Returned on both fresh cancels and idempotent no-ops.',
  })
  .meta({ ref: 'JobCancelResponse' })

export type JobCancelResponse = z.infer<typeof JobCancelResponseSchema>

export const JobDetailResponseSchema = z
  .object({
    create_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Job creation timestamp (Unix timestamp in milliseconds)' }),
    execution_end_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
      })
      .exactOptional(),
    execution_error: ExecutionErrorSchema.meta({
      description:
        'Detailed execution error from ComfyUI (only for failed jobs with structured error data)',
    }).exactOptional(),
    execution_meta: z
      .any()
      .meta({ description: 'Node-level execution metadata (only for terminal states)' })
      .exactOptional(),
    execution_start_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Workflow execution start timestamp (Unix milliseconds, only present once execution has started)',
      })
      .exactOptional(),
    execution_status: z
      .any()
      .meta({ description: 'ComfyUI execution status and timeline (only for terminal states)' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Unique job identifier' }),
    outputs: z
      .any()
      .meta({ description: 'Full outputs object from ComfyUI (only for terminal states)' })
      .exactOptional(),
    outputs_count: z
      .int()
      .meta({ description: 'Total number of output files (omitted for non-terminal states)' })
      .exactOptional(),
    preview_output: z
      .any()
      .meta({ description: 'Primary preview output (only for terminal states)' })
      .exactOptional(),
    previewable_outputs_count: z
      .int()
      .meta({
        description:
          'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'in_progress', 'completed', 'failed', 'cancelled'])
      .meta({ description: 'User-friendly job status' }),
    update_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Last update timestamp (Unix timestamp in milliseconds)' }),
    user_id: z
      .string()
      .meta({
        description:
          "ID of the user that owns this job (see the `workspace_id`\ndescription above for why this is always the caller's own id\non a successful response).\n",
      })
      .exactOptional(),
    workflow: z
      .any()
      .meta({
        description:
          'Full ComfyUI workflow (10-100KB, omitted if not available).\n\nSensitive credentials are redacted before the response is returned:\n`extra_data.api_key_comfy_org`, when present, is replaced with the\nliteral string `"[REDACTED]"`. The field is preserved (not removed)\nso existence checks still pass, but the value is not usable.\n',
      })
      .exactOptional(),
    workflow_id: z
      .string()
      .meta({ description: 'UUID identifying the workflow graph definition' })
      .exactOptional(),
    workflow_version_id: z
      .string()
      .meta({
        description:
          "UUID of the cloud workflow version this job is pinned to, if the\nsubmission carried one (see PromptRequest's workflow_version_id).\nAbsent for jobs submitted without that association, including\nevery job submitted through the public API v2 today.\n",
      })
      .exactOptional(),
    workspace_id: z
      .string()
      .meta({
        description:
          "ID of the workspace that owns this job. A successful (200)\nresponse from this operation is only ever returned for the\ncaller's own job (see this operation's ownership-scoped\nquery), so this is always the caller's own workspace —\nconsumers that also need to correlate this job to its\nlive-progress broadcast channel (workspace+user scoped; see\nthe internal common/gateways/broadcast package) can use this\nvalue directly rather than resolving their own identity a\nsecond way.\n",
      })
      .exactOptional(),
  })
  .meta({ description: 'Full job details including workflow and outputs' })
  .meta({ ref: 'JobDetailResponse' })

export type JobDetailResponse = z.infer<typeof JobDetailResponseSchema>

export const JobEntrySchema = z
  .object({
    create_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Job creation timestamp (Unix timestamp in milliseconds)' }),
    execution_end_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
      })
      .exactOptional(),
    execution_error: ExecutionErrorSchema.meta({
      description:
        'Detailed execution error from ComfyUI (only for failed jobs with structured error data)',
    }).exactOptional(),
    execution_start_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Workflow execution start timestamp (Unix milliseconds, only present for terminal states)',
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Unique job identifier' }),
    outputs_count: z
      .int()
      .meta({ description: 'Total number of output files (omitted for non-terminal states)' })
      .exactOptional(),
    preview_output: z
      .any()
      .meta({ description: 'Primary preview output (only present for terminal states)' })
      .exactOptional(),
    previewable_outputs_count: z
      .int()
      .meta({
        description:
          'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'in_progress', 'completed', 'failed', 'cancelled'])
      .meta({ description: 'User-friendly job status' }),
    workflow_id: z
      .string()
      .meta({ description: 'UUID identifying the workflow graph definition' })
      .exactOptional(),
  })
  .meta({ description: 'Lightweight job data for list views (workflow and full outputs excluded)' })
  .meta({ ref: 'JobEntry' })

export type JobEntry = z.infer<typeof JobEntrySchema>

export const JobStatusResponseSchema = z
  .object({
    assigned_inference: z
      .string()
      .nullable()
      .meta({ description: 'The inference instance assigned to this job (if any)' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ description: 'When the job was created' }),
    error_message: z
      .string()
      .nullable()
      .meta({ description: 'Error message if the job failed' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'The job ID' }),
    last_state_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the job status was last changed' })
      .exactOptional(),
    status: z
      .enum(['waiting_to_dispatch', 'pending', 'in_progress', 'completed', 'error', 'cancelled'])
      .meta({ description: 'Current job status' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the job was last updated' }),
  })
  .meta({ description: 'Job status information' })
  .meta({ ref: 'JobStatusResponse' })

export type JobStatusResponse = z.infer<typeof JobStatusResponseSchema>

export const JobsCancelRequestSchema = z
  .strictObject({
    job_ids: z
      .array(z.uuid())
      .min(1)
      .max(100)
      .meta({ description: 'Job identifiers (UUIDs) to cancel.' }),
  })
  .meta({ description: 'Request to cancel multiple jobs by ID.' })
  .meta({ ref: 'JobsCancelRequest' })

export type JobsCancelRequest = z.infer<typeof JobsCancelRequestSchema>

export const JobsCancelResponseSchema = z
  .object({
    cancelled: z
      .array(z.string())
      .meta({
        description:
          'Job IDs for which a cancel event was successfully dispatched by this\ncall. Jobs already in a terminal or cancelling state are idempotently\nskipped and will not appear here.\n',
      }),
  })
  .meta({ description: 'Response for POST /api/jobs/cancel.' })
  .meta({ ref: 'JobsCancelResponse' })

export type JobsCancelResponse = z.infer<typeof JobsCancelResponseSchema>

export const JobsListResponseSchema = z
  .object({
    jobs: z
      .array(JobEntrySchema)
      .meta({ description: 'Array of jobs ordered by specified sort field' }),
    pagination: PaginationInfoSchema,
  })
  .meta({ description: 'Paginated list of jobs for the authenticated user.' })
  .meta({ ref: 'JobsListResponse' })

export type JobsListResponse = z.infer<typeof JobsListResponseSchema>

export const ListAssetsResponseSchema = z
  .object({
    assets: z.array(AssetSchema).meta({ description: 'List of assets matching the query' }),
    has_more: z
      .boolean()
      .meta({ description: 'Whether more assets are available beyond this page' }),
    next_cursor: z
      .string()
      .meta({
        description:
          'Opaque cursor to pass as the `after` query parameter to fetch the\nnext page. Omitted from the response when there are no more results.\n',
      })
      .exactOptional(),
    total: z.int().meta({ description: 'Total number of assets matching the filters' }),
  })
  .meta({ description: 'Paginated list of assets belonging to the authenticated user.' })
  .meta({ ref: 'ListAssetsResponse' })

export type ListAssetsResponse = z.infer<typeof ListAssetsResponseSchema>

export const TagInfoSchema = z
  .object({
    count: z.int().meta({ description: 'Number of assets using this tag' }),
    name: z.string().meta({ description: 'Tag name' }),
  })
  .meta({ description: 'Metadata for a single tag that can be applied to assets.' })
  .meta({ ref: 'TagInfo' })

export type TagInfo = z.infer<typeof TagInfoSchema>

export const ListTagsResponseSchema = z
  .object({
    has_more: z.boolean().meta({ description: 'Whether more tags are available' }),
    tags: z.array(TagInfoSchema).meta({ description: 'List of tags' }),
    total: z.int().meta({ description: 'Total number of tags' }),
  })
  .meta({ description: 'Paginated list of available asset tags.' })
  .meta({ ref: 'ListTagsResponse' })

export type ListTagsResponse = z.infer<typeof ListTagsResponseSchema>

export const ModelFileSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The filename of the model', examples: ['model.safetensors'] }),
    pathIndex: z
      .int()
      .meta({ description: 'Index of the path where this model is located', examples: [0] }),
    size: z
      .int()
      .min(0)
      .meta({ description: 'File size in bytes', examples: [1048576] }),
  })
  .meta({ description: 'Represents a model file with metadata' })
  .meta({ ref: 'ModelFile' })

export type ModelFile = z.infer<typeof ModelFileSchema>

export const ModelFolderSchema = z
  .object({
    folders: z
      .array(z.string())
      .meta({
        description: 'List of paths where models of this type are stored',
        examples: [['checkpoints']],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the model folder', examples: ['checkpoints'] }),
  })
  .meta({ description: 'Represents a folder containing models' })
  .meta({ ref: 'ModelFolder' })

export type ModelFolder = z.infer<typeof ModelFolderSchema>

export const NodeInfoSchema = z
  .object({
    api_node: z.boolean().meta({ description: 'Whether this is an API node' }).exactOptional(),
    category: z.string().meta({ description: 'Category of the node' }).exactOptional(),
    deprecated: z.boolean().meta({ description: 'Whether the node is deprecated' }).exactOptional(),
    description: z.string().meta({ description: 'Description of the node' }).exactOptional(),
    display_name: z.string().meta({ description: 'Display name of the node' }).exactOptional(),
    experimental: z
      .boolean()
      .meta({ description: 'Whether the node is experimental' })
      .exactOptional(),
    input: z.any().meta({ description: 'Input specifications for the node' }).exactOptional(),
    input_order: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'Order of inputs for display' })
      .exactOptional(),
    name: z.string().meta({ description: 'Internal name of the node' }).exactOptional(),
    output: z.array(z.string()).meta({ description: 'Output types of the node' }).exactOptional(),
    output_is_list: z
      .array(z.boolean())
      .meta({ description: 'Whether each output is a list' })
      .exactOptional(),
    output_name: z.array(z.string()).meta({ description: 'Names of the outputs' }).exactOptional(),
    output_node: z
      .boolean()
      .meta({ description: 'Whether this is an output node' })
      .exactOptional(),
    output_tooltips: z
      .array(z.string())
      .meta({ description: 'Tooltips for outputs' })
      .exactOptional(),
    python_module: z
      .string()
      .meta({ description: 'Python module implementing the node' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing a single ComfyUI node type and its inputs/outputs.' })
  .meta({ ref: 'NodeInfo' })

export type NodeInfo = z.infer<typeof NodeInfoSchema>

export const PromptErrorResponseSchema = z
  .any()
  .meta({ description: 'Error response for ComfyUI prompt execution.' })
  .meta({ ref: 'PromptErrorResponse' })

export type PromptErrorResponse = z.infer<typeof PromptErrorResponseSchema>

export const PromptInfoSchema = z
  .object({
    exec_info: z
      .object({
        queue_remaining: z
          .int()
          .meta({ description: 'Number of items remaining in the queue' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about the currently running and queued prompts.' })
  .meta({ ref: 'PromptInfo' })

export type PromptInfo = z.infer<typeof PromptInfoSchema>

export const PromptRequestSchema = z
  .object({
    extra_data: z
      .any()
      .meta({ description: 'Extra data to be associated with the prompt' })
      .exactOptional(),
    front: z
      .boolean()
      .meta({ description: 'If true, adds the prompt to the front of the queue' })
      .exactOptional(),
    number: z
      .number()
      .meta({ description: 'Priority number for the queue (lower numbers have higher priority)' })
      .exactOptional(),
    partial_execution_targets: z
      .array(z.string())
      .meta({ description: 'List of node names to execute' })
      .exactOptional(),
    prompt: z.any().meta({ description: 'The workflow graph to execute' }),
    workflow_id: z
      .string()
      .meta({
        description: 'UUID identifying the cloud workflow entity to associate with this job',
      })
      .exactOptional(),
    workflow_metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Key/values echoed on the json websocket messages of this prompt that carry a `prompt_id`, so a client can tell which of its open workflows a message belongs to. Messages without a `prompt_id`, such as `status`, do not carry it, because a single socket serves every open workflow and such a message has no one owner. The server does not interpret the contents. Limited to 256 bytes serialised; a larger or non-object value is ignored. When this field is omitted, the server falls back to `{workflow_id: extra_data.extra_pnginfo.workflow.id}` if the submitted workflow carries an id, so a client that sends only the workflow gets the same messages. Note the `workflow_id` key a client typically sends here is the graph id from `extra_pnginfo.workflow.id`, which is not the same thing as the `workflow_id` field above.',
      })
      .exactOptional(),
    workflow_version_id: z
      .string()
      .meta({ description: 'UUID identifying the workflow version to associate with this job' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for submitting a ComfyUI workflow prompt for execution.' })
  .meta({ ref: 'PromptRequest' })

export type PromptRequest = z.infer<typeof PromptRequestSchema>

export const PromptResponseSchema = z
  .object({
    node_errors: z
      .any()
      .meta({ description: 'Any errors in the nodes of the prompt' })
      .exactOptional(),
    number: z.number().meta({ description: 'Priority number in the queue' }).exactOptional(),
    prompt_id: z
      .uuid()
      .meta({ description: 'Unique identifier for the prompt execution' })
      .exactOptional(),
  })
  .meta({ description: 'Response returned after successfully queuing a workflow prompt.' })
  .meta({ ref: 'PromptResponse' })

export type PromptResponse = z.infer<typeof PromptResponseSchema>

export const PublishWorkflowAssetsRequestSchema = z
  .object({
    asset_ids: z
      .array(z.string())
      .meta({ description: 'IDs of assets (inputs and models) to snapshot.' }),
  })
  .meta({ description: 'Request body for publishing workflow assets to the Hub.' })
  .meta({ ref: 'PublishWorkflowAssetsRequest' })

export type PublishWorkflowAssetsRequest = z.infer<typeof PublishWorkflowAssetsRequestSchema>

export const PublishedWorkflowDetailSchema = z
  .object({
    assets: z
      .array(AssetInfoSchema)
      .meta({ description: 'Published assets with their library status for the caller.' }),
    listed: z.boolean(),
    name: z.string().meta({ description: 'Human-readable workflow name.' }),
    publish_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    share_id: z.string(),
    workflow_id: z.string(),
    workflow_json: z.any().meta({ description: 'The workflow JSON content at publish time.' }),
  })
  .meta({ description: 'Full detail of a publicly published workflow on the Hub.' })
  .meta({ ref: 'PublishedWorkflowDetail' })

export type PublishedWorkflowDetail = z.infer<typeof PublishedWorkflowDetailSchema>

export const QueueInfoSchema = z
  .object({
    queue_pending: z
      .array(
        z
          .array(z.any())
          .length(5)
          .meta({
            description:
              'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
          }),
      )
      .meta({ description: 'Array of pending job items (ordered by creation time, oldest first)' })
      .exactOptional(),
    queue_running: z
      .array(
        z
          .array(z.any())
          .length(5)
          .meta({
            description:
              'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
          }),
      )
      .meta({ description: 'Array of currently running job items' })
      .exactOptional(),
  })
  .meta({ description: 'Queue information with pending and running jobs' })
  .meta({ ref: 'QueueInfo' })

export type QueueInfo = z.infer<typeof QueueInfoSchema>

export const QueueManageRequestSchema = z
  .strictObject({
    clear: z
      .boolean()
      .meta({ description: 'If true, clear all pending jobs from the queue' })
      .exactOptional(),
    delete: z
      .array(z.string())
      .meta({
        description: 'Array of job IDs to cancel; pending and running jobs transition to cancelled',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to manage queue operations' })
  .meta({ ref: 'QueueManageRequest' })

export type QueueManageRequest = z.infer<typeof QueueManageRequestSchema>

export const QueueManageResponseSchema = z
  .object({
    cleared: z.boolean().meta({ description: 'Whether the queue was cleared' }).exactOptional(),
    deleted: z
      .array(z.string())
      .meta({ description: 'Array of job IDs that were successfully cancelled' })
      .exactOptional(),
  })
  .meta({ description: 'Response after a queue management action (delete or clear).' })
  .meta({ ref: 'QueueManageResponse' })

export type QueueManageResponse = z.infer<typeof QueueManageResponseSchema>

export const SystemStatsResponseSchema = z
  .object({
    devices: z.array(
      z.object({
        name: z.string().meta({ description: 'Device name' }),
        type: z.string().meta({ description: 'Device type' }),
        vram_free: z.number().meta({ description: 'Free VRAM in bytes' }).exactOptional(),
        vram_total: z.number().meta({ description: 'Total VRAM in bytes' }).exactOptional(),
      }),
    ),
    system: z.object({
      argv: z.array(z.string()).meta({ description: 'Command line arguments' }),
      cloud_version: z
        .string()
        .meta({ description: 'Cloud ingest service version (commit hash)' })
        .exactOptional(),
      comfyui_frontend_version: z
        .string()
        .meta({ description: 'ComfyUI frontend version (commit hash or tag)' })
        .exactOptional(),
      comfyui_version: z.string().meta({ description: 'ComfyUI version' }),
      deploy_environment: z
        .string()
        .meta({
          description:
            'How this ComfyUI instance is deployed (e.g. cloud, local-git, local-portable, local-desktop)',
        })
        .exactOptional(),
      embedded_python: z.boolean().meta({ description: 'Whether using embedded Python' }),
      os: z.string().meta({ description: 'Operating system' }),
      python_version: z.string().meta({ description: 'Python version' }),
      pytorch_version: z.string().meta({ description: 'PyTorch version' }),
      ram_free: z.number().meta({ description: 'Free RAM in bytes' }),
      ram_total: z.number().meta({ description: 'Total RAM in bytes' }),
      workflow_templates_version: z
        .string()
        .meta({ description: 'Workflow templates version' })
        .exactOptional(),
    }),
  })
  .meta({ description: 'System statistics response' })
  .meta({ ref: 'SystemStatsResponse' })

export type SystemStatsResponse = z.infer<typeof SystemStatsResponseSchema>

export const TagsModificationResponseSchema = z
  .object({
    added: z
      .array(z.string())
      .meta({ description: 'Tags that were successfully added (for add operation)' })
      .exactOptional(),
    already_present: z
      .array(z.string())
      .meta({ description: 'Tags that were already present (for add operation)' })
      .exactOptional(),
    not_present: z
      .array(z.string())
      .meta({ description: 'Tags that were not present (for remove operation)' })
      .exactOptional(),
    removed: z
      .array(z.string())
      .meta({ description: 'Tags that were successfully removed (for remove operation)' })
      .exactOptional(),
    total_tags: z
      .array(z.string())
      .meta({ description: 'All tags on the asset after the operation' }),
  })
  .meta({ description: 'Response after adding, updating, or removing tags on an asset.' })
  .meta({ ref: 'TagsModificationResponse' })

export type TagsModificationResponse = z.infer<typeof TagsModificationResponseSchema>

export const TaskEntrySchema = z
  .object({
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When task completed or failed (null if not finished)' })
      .exactOptional(),
    create_time: z.iso.datetime({ offset: true }).meta({ description: 'Task creation timestamp' }),
    id: z.uuid().meta({ description: 'Unique task identifier' }),
    started_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When task execution started (null if not started)' })
      .exactOptional(),
    status: z
      .enum(['created', 'running', 'completed', 'failed'])
      .meta({ description: 'Current task status' }),
    task_name: z.string().meta({ description: 'Task type name (e.g., model_upload)' }),
  })
  .meta({ description: 'Task data for list views' })
  .meta({ ref: 'TaskEntry' })

export type TaskEntry = z.infer<typeof TaskEntrySchema>

export const TaskResponseSchema = z
  .object({
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When task completed or failed (null if not finished)' })
      .exactOptional(),
    create_time: z.iso.datetime({ offset: true }).meta({ description: 'Task creation timestamp' }),
    error_message: z
      .string()
      .meta({ description: 'Error message on failure (null if not failed)' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Unique task identifier' }),
    idempotency_key: z
      .string()
      .meta({ description: 'Caller-provided key for idempotent task creation' }),
    payload: z.any().meta({ description: 'Task input data' }),
    result: z
      .any()
      .meta({ description: 'Task output data (null if not completed)' })
      .exactOptional(),
    started_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When task execution started (null if not started)' })
      .exactOptional(),
    status: z
      .enum(['created', 'running', 'completed', 'failed'])
      .meta({ description: 'Current task status' }),
    task_name: z.string().meta({ description: 'Task type name (e.g., model_upload)' }),
    update_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Task last update timestamp' }),
  })
  .meta({ description: 'Full task details including payload and result' })
  .meta({ ref: 'TaskResponse' })

export type TaskResponse = z.infer<typeof TaskResponseSchema>

export const TasksListResponseSchema = z
  .object({
    pagination: PaginationInfoSchema,
    tasks: z.array(TaskEntrySchema).meta({ description: 'Array of tasks ordered by create_time' }),
  })
  .meta({ description: 'Paginated list of background tasks for the authenticated user.' })
  .meta({ ref: 'TasksListResponse' })

export type TasksListResponse = z.infer<typeof TasksListResponseSchema>

export const UpdateWorkflowRequestSchema = z
  .object({
    default_view: z
      .enum(['workflow', 'app'])
      .meta({ description: 'New default view mode' })
      .exactOptional(),
    description: z.string().meta({ description: 'New description' }).exactOptional(),
    name: z.string().meta({ description: 'New display name' }).exactOptional(),
  })
  .meta({ description: 'Request body for updating an existing saved workflow.' })
  .meta({ ref: 'UpdateWorkflowRequest' })

export type UpdateWorkflowRequest = z.infer<typeof UpdateWorkflowRequestSchema>

export const UserDataResponseFullSchema = z
  .object({
    modified: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'UNIX timestamp of the last modification in milliseconds.' })
      .exactOptional(),
    path: z.string().exactOptional(),
    size: z.int().exactOptional(),
  })
  .meta({
    description: 'User data listing entry with file metadata (path, size, modification time).',
  })
  .meta({ ref: 'UserDataResponseFull' })

export type UserDataResponseFull = z.infer<typeof UserDataResponseFullSchema>

export const UserResponseSchema = z
  .object({
    id: z.string().meta({ description: 'Firebase UID of the authenticated user' }),
    status: z
      .string()
      .meta({ description: 'User status (always "active" for authenticated users)' }),
  })
  .meta({ description: 'User information response' })
  .meta({ ref: 'UserResponse' })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const WorkflowForkedFromSchema = z
  .object({
    workflow_id: z.string().exactOptional(),
    workflow_version_id: z.string().exactOptional(),
  })
  .meta({ description: 'Reference to the parent workflow from which this workflow was forked.' })
  .meta({ ref: 'WorkflowForkedFrom' })

export type WorkflowForkedFrom = z.infer<typeof WorkflowForkedFromSchema>

export const WorkflowResponseSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    created_by: z.string(),
    default_view: z.enum(['workflow', 'app']).exactOptional(),
    description: z.string().exactOptional(),
    forked_from: WorkflowForkedFromSchema.exactOptional(),
    id: z.string(),
    latest_version: z.int(),
    name: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Full workflow entity including metadata and version history.' })
  .meta({ ref: 'WorkflowResponse' })

export type WorkflowResponse = z.infer<typeof WorkflowResponseSchema>

export const WorkflowListResponseSchema = z
  .object({ data: z.array(WorkflowResponseSchema), pagination: PaginationInfoSchema })
  .meta({ description: 'Paginated list of saved workflows.' })
  .meta({ ref: 'WorkflowListResponse' })

export type WorkflowListResponse = z.infer<typeof WorkflowListResponseSchema>

export const WorkflowPublishInfoSchema = z
  .object({
    assets: z.array(AssetInfoSchema).meta({ description: 'Published assets (inputs and models).' }),
    listed: z.boolean(),
    publish_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    share_id: z.string(),
    workflow_id: z.string(),
  })
  .meta({ description: 'Publishing metadata for a workflow shared to the Hub.' })
  .meta({ ref: 'WorkflowPublishInfo' })

export type WorkflowPublishInfo = z.infer<typeof WorkflowPublishInfoSchema>

export const WorkflowVersionContentResponseSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    created_by: z.string(),
    dependency_asset_ids: z.array(z.string()).exactOptional(),
    id: z.string(),
    version: z.int(),
    workflow_json: z.any(),
  })
  .meta({ description: 'Full workflow version including the serialized workflow JSON.' })
  .meta({ ref: 'WorkflowVersionContentResponse' })

export type WorkflowVersionContentResponse = z.infer<typeof WorkflowVersionContentResponseSchema>

export const WorkflowVersionResponseSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    created_by: z.string(),
    id: z.string(),
    latest_version: z.int(),
    version: z.int(),
  })
  .meta({ description: 'Metadata for a single workflow version.' })
  .meta({ ref: 'WorkflowVersionResponse' })

export type WorkflowVersionResponse = z.infer<typeof WorkflowVersionResponseSchema>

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
