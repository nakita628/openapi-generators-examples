import { defineHandler } from 'hono/factory'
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

export type FeedbackRequest = z.infer<typeof FeedbackRequestSchema>

export const FeedbackResponseSchema = z
  .object({})
  .meta({ description: 'Response after submitting feedback' })

export type FeedbackResponse = z.infer<typeof FeedbackResponseSchema>

export const ForkWorkflowRequestSchema = z
  .object({
    name: z.string().meta({ description: 'Name for the forked workflow' }).exactOptional(),
    source_version: z.int().meta({ description: 'Version number to fork from' }),
  })
  .meta({ description: "Request body for forking an existing workflow into the user's account." })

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

export type GetUserDataResponseFullFile = z.infer<typeof GetUserDataResponseFullFileSchema>

export const GetUserDataResponseFullSchema = z
  .array(GetUserDataResponseFullFileSchema)
  .meta({
    description:
      'List of user data file entries (each with path, size, and modification time) returned when full_info=true.',
  })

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

export type HistoryDetailEntry = z.infer<typeof HistoryDetailEntrySchema>

export const HistoryDetailResponseSchema = z
  .record(z.string(), HistoryDetailEntrySchema)
  .meta({
    description:
      'Detailed execution history response for a specific prompt.\nReturns a dictionary with prompt_id as key and full history data as value.\n',
  })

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

export type JobsCancelResponse = z.infer<typeof JobsCancelResponseSchema>

export const JobsListResponseSchema = z
  .object({
    jobs: z
      .array(JobEntrySchema)
      .meta({ description: 'Array of jobs ordered by specified sort field' }),
    pagination: PaginationInfoSchema,
  })
  .meta({ description: 'Paginated list of jobs for the authenticated user.' })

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

export type ListAssetsResponse = z.infer<typeof ListAssetsResponseSchema>

export const TagInfoSchema = z
  .object({
    count: z.int().meta({ description: 'Number of assets using this tag' }),
    name: z.string().meta({ description: 'Tag name' }),
  })
  .meta({ description: 'Metadata for a single tag that can be applied to assets.' })

export type TagInfo = z.infer<typeof TagInfoSchema>

export const ListTagsResponseSchema = z
  .object({
    has_more: z.boolean().meta({ description: 'Whether more tags are available' }),
    tags: z.array(TagInfoSchema).meta({ description: 'List of tags' }),
    total: z.int().meta({ description: 'Total number of tags' }),
  })
  .meta({ description: 'Paginated list of available asset tags.' })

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

export type NodeInfo = z.infer<typeof NodeInfoSchema>

export const PromptErrorResponseSchema = z
  .any()
  .meta({ description: 'Error response for ComfyUI prompt execution.' })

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

export type PromptResponse = z.infer<typeof PromptResponseSchema>

export const PublishWorkflowAssetsRequestSchema = z
  .object({
    asset_ids: z
      .array(z.string())
      .meta({ description: 'IDs of assets (inputs and models) to snapshot.' }),
  })
  .meta({ description: 'Request body for publishing workflow assets to the Hub.' })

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

export type TaskResponse = z.infer<typeof TaskResponseSchema>

export const TasksListResponseSchema = z
  .object({
    pagination: PaginationInfoSchema,
    tasks: z.array(TaskEntrySchema).meta({ description: 'Array of tasks ordered by create_time' }),
  })
  .meta({ description: 'Paginated list of background tasks for the authenticated user.' })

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

export type UserDataResponseFull = z.infer<typeof UserDataResponseFullSchema>

export const UserResponseSchema = z
  .object({
    id: z.string().meta({ description: 'Firebase UID of the authenticated user' }),
    status: z
      .string()
      .meta({ description: 'User status (always "active" for authenticated users)' }),
  })
  .meta({ description: 'User information response' })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const WorkflowForkedFromSchema = z
  .object({
    workflow_id: z.string().exactOptional(),
    workflow_version_id: z.string().exactOptional(),
  })
  .meta({ description: 'Reference to the parent workflow from which this workflow was forked.' })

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

export type WorkflowResponse = z.infer<typeof WorkflowResponseSchema>

export const WorkflowListResponseSchema = z
  .object({ data: z.array(WorkflowResponseSchema), pagination: PaginationInfoSchema })
  .meta({ description: 'Paginated list of saved workflows.' })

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

export const getApiAssetsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: ListAssetsResponseSchema,
})

export const postApiAssetsHandler = defineHandler({
  form: z.object({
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
  response: AssetCreatedSchema,
})

export const getApiAssetsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: AssetSchema,
})

export const putApiAssetsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z
    .looseObject({
      mime_type: z.string().meta({ description: 'Updated MIME type of the asset' }).exactOptional(),
      name: z.string().meta({ description: 'New display name for the asset' }).exactOptional(),
      preview_id: z.uuid().meta({ description: 'Updated preview asset ID' }).exactOptional(),
      user_metadata: z.any().meta({ description: 'Updated custom metadata' }).exactOptional(),
    })
    .refine((val) => Object.keys(val).length >= 1),
  response: AssetUpdatedSchema,
})

export const deleteApiAssetsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getApiAssetsIdContentHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    disposition: z.enum(['inline', 'attachment']).default('attachment').exactOptional(),
  }),
})

export const postApiAssetsIdTagsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    tags: z.array(z.string()).min(1).meta({ description: 'Tags to add to the asset' }),
  }),
  response: TagsModificationResponseSchema,
})

export const deleteApiAssetsIdTagsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    tags: z.array(z.string()).min(1).meta({ description: 'Tags to remove from the asset' }),
  }),
  response: TagsModificationResponseSchema,
})

export const postApiAssetsFromHashHandler = defineHandler({
  json: z.object({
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
  response: AssetCreatedSchema,
})

export const headApiAssetsHashHashHandler = defineHandler({
  param: z.object({
    hash: z
      .string()
      .regex(/^blake3:[a-f0-9]{64}$/)
      .meta({
        examples: ['blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678'],
      }),
  }),
})

export const postApiAssetsPruneHandler = defineHandler({
  response: z.object({
    marked: z.int().meta({ description: 'Number of assets marked as missing' }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          '"completed", or "cancelled" when a cancel stopped the prune part way; the assets it marked before that stay marked',
      })
      .exactOptional(),
  }),
})

export const postApiAssetsSeedHandler = defineHandler({
  json: z.object({
    roots: z
      .array(z.string())
      .meta({ description: 'Root folder paths to scan (if omitted, scans all)' })
      .exactOptional(),
  }),
  response: z.object({ status: z.string().exactOptional() }),
})

export const postApiAssetsSeedCancelHandler = defineHandler({
  response: z.object({ status: z.string().exactOptional() }),
})

export const getApiAssetsSeedStatusHandler = defineHandler({
  response: z
    .any()
    .meta({ description: 'Scan progress details (files scanned, total, status, etc.)' }),
})

export const getApiAssetsTagsRefineHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    include_public: z.stringbool().default(true).exactOptional(),
  }),
  response: AssetTagHistogramResponseSchema,
})

export const getApiBillingChurnkeyAuthHandler = defineHandler({
  response: ChurnkeyAuthResponseSchema,
})

export const getApiDefaultWorkflowHandler = defineHandler({ response: z.any() })

export const postApiDeployBundleHandler = defineHandler({
  json: z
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
  response: z.object({
    bundle_id: z.uuid(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the bundle stops being readable (24 hours after creation).' }),
    url: z
      .url()
      .meta({
        description:
          'The Create a Build wizard link that opens the bundle (/profile/builds/new?step=import&bundle=&workspace=&bundle_workspace=).',
      }),
    workspace_id: z
      .string()
      .meta({ description: "The workspace the bundle belongs to (the credential's)." }),
  }),
})

export const getApiDeploySummaryHandler = defineHandler({
  response: z.object({
    custom_nodes: z
      .int()
      .meta({ description: 'Custom node packages found in the custom_nodes folders' }),
    models: z.int().meta({ description: 'Model files found across the model folders' }),
  }),
})

export const getApiEmbeddingsHandler = defineHandler({ response: z.array(z.string()) })

export const getApiExperimentModelsHandler = defineHandler({ response: z.array(ModelFolderSchema) })

export const getApiExperimentModelsFolderHandler = defineHandler({
  param: z.object({ folder: z.string().meta({ examples: ['checkpoints'] }) }),
  response: z.array(ModelFileSchema),
})

export const getApiExtensionsHandler = defineHandler({
  response: z
    .array(z.string())
    .meta({ description: 'URL paths (relative to web root) of available extension JS files' }),
})

export const getApiFeaturesHandler = defineHandler({
  response: z.looseObject({
    agent: z
      .object({
        reason: z
          .string()
          .meta({
            description:
              'Why the host failed or crashed. Present whenever set, in any state (including starting after a crash).',
          })
          .exactOptional(),
        state: z.enum(['starting', 'ready', 'failed']),
      })
      .meta({
        description:
          'Local ComfyUI only: lifecycle of the optional local agent host. Present only when the agent is enabled.',
      })
      .exactOptional(),
    deploy_to_cloud: z
      .boolean()
      .meta({
        description:
          'Local ComfyUI only: whether the UI should offer Deploy to Cloud. True when the server is not --offline and this installation has ever had a prompt queued by a non-browser client (a persistent marker in the user directory). A discovery hint only: it grants nothing, and the /api/deploy/* routes do not check it. Not settable with --feature-flag.',
      })
      .exactOptional(),
    free_tier_balance: z
      .object({
        allowance: z.int().meta({ description: 'Total free jobs granted for the current period' }),
        remaining: z
          .int()
          .meta({ description: 'Free jobs remaining (allowance - used, floored at 0)' }),
        used: z.int().meta({ description: 'Free jobs consumed so far' }),
      })
      .meta({
        description:
          'Free-tier job allowance for an authenticated non-paid (FREE-tier) user in the rollout. Absent for paid users and unauthenticated requests. Synthesized from config before a grant row exists so a brand-new user still sees their full allowance.',
      })
      .exactOptional(),
    max_upload_size: z.int().meta({ description: 'Maximum upload size in bytes' }).exactOptional(),
    server_boot_id: z
      .string()
      .meta({
        description:
          'Local ComfyUI only: a random id that is new on every server start. A client that reconnects and gets a different value knows the server restarted, so node definitions it loaded earlier may be stale. Not settable with --feature-flag.',
      })
      .exactOptional(),
    supports_preview_metadata: z
      .boolean()
      .meta({ description: 'Whether the server supports preview metadata' })
      .exactOptional(),
  }),
})

export const postApiFeedbackHandler = defineHandler({
  json: FeedbackRequestSchema,
  response: FeedbackResponseSchema,
})

export const getApiFilesMaskLayersHandler = defineHandler({
  query: z.object({ filename: z.string().meta({ examples: ['abc123def456.png'] }) }),
  response: z.object({
    mask: z.string().nullable().meta({ description: 'Filename of the mask layer' }).exactOptional(),
    paint: z
      .string()
      .nullable()
      .meta({ description: 'Filename of the paint strokes layer' })
      .exactOptional(),
    painted: z
      .string()
      .nullable()
      .meta({ description: 'Filename of the painted image layer' })
      .exactOptional(),
    painted_masked: z
      .string()
      .nullable()
      .meta({ description: 'Filename of the final composite layer' })
      .exactOptional(),
  }),
})

export const postApiFreeHandler = defineHandler({
  json: z.object({
    free_memory: z
      .boolean()
      .meta({ description: 'Run garbage collection and free cached memory' })
      .exactOptional(),
    unload_models: z
      .boolean()
      .meta({ description: 'Unload all models from VRAM/RAM' })
      .exactOptional(),
  }),
})

export const getApiGlobalSubgraphsHandler = defineHandler({
  response: z.record(z.string(), GlobalSubgraphInfoSchema),
})

export const getApiGlobalSubgraphsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GlobalSubgraphDataSchema,
})

export const postApiHistoryHandler = defineHandler({ json: HistoryManageRequestSchema })

export const getApiHistoryV2Handler = defineHandler({
  query: z.object({
    max_items: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: HistoryResponseSchema,
})

export const getApiHistoryV2PromptIdHandler = defineHandler({
  param: z.object({ prompt_id: z.string() }),
  response: HistoryDetailResponseSchema,
})

export const getApiI18nHandler = defineHandler({
  response: z.any().meta({ description: 'Nested map of locale to translation key-value pairs' }),
})

export const postApiInterruptHandler = defineHandler({})

export const getApiJobJobIdStatusHandler = defineHandler({
  param: z.object({ job_id: z.uuid() }),
  response: JobStatusResponseSchema,
})

export const getApiJobsHandler = defineHandler({
  query: z.object({
    status: z.string().exactOptional(),
    workflow_id: z.string().exactOptional(),
    output_type: z.enum(['image', 'video', 'audio', '3d']).exactOptional(),
    sort_by: z.enum(['create_time', 'execution_time']).default('create_time').exactOptional(),
    sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    after: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: JobsListResponseSchema,
})

export const getApiJobsJobIdHandler = defineHandler({
  param: z.object({ job_id: z.uuid() }),
  query: z.object({ short_link: z.enum(['ephemeral_tool_chain', 'default']).exactOptional() }),
  response: JobDetailResponseSchema,
})

export const getApiJobsJobIdAssetsHandler = defineHandler({
  param: z.object({ job_id: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: JobAssetsResponseSchema,
})

export const postApiJobsJobIdCancelHandler = defineHandler({
  param: z.object({ job_id: z.uuid() }),
  response: JobCancelResponseSchema,
})

export const postApiJobsCancelHandler = defineHandler({
  json: JobsCancelRequestSchema,
  response: JobsCancelResponseSchema,
})

export const getApiNodeReplacementsHandler = defineHandler({ response: z.any() })

export const getApiObjectInfoHandler = defineHandler({
  response: z.record(z.string(), NodeInfoSchema),
})

export const getApiPromptHandler = defineHandler({ response: PromptInfoSchema })

export const postApiPromptHandler = defineHandler({
  json: PromptRequestSchema,
  response: PromptResponseSchema,
})

export const getApiQueueHandler = defineHandler({ response: QueueInfoSchema })

export const postApiQueueHandler = defineHandler({
  json: QueueManageRequestSchema,
  response: QueueManageResponseSchema,
})

export const getApiSettingsHandler = defineHandler({
  response: z.any().meta({ description: 'User settings as key-value pairs' }),
})

export const postApiSettingsHandler = defineHandler({
  json: z.any().meta({ description: 'Settings to update as key-value pairs' }),
  response: z.any().meta({ description: 'Updated user settings' }),
})

export const getApiSettingsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z
    .object({ value: z.any().meta({ description: 'The setting value' }).exactOptional() })
    .meta({ description: 'Setting value response' }),
})

export const postApiSettingsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.any().meta({ description: 'New value for the setting' }),
  response: z
    .object({ value: z.any().meta({ description: 'The updated setting value' }).exactOptional() })
    .meta({ description: 'Updated setting value response' }),
})

export const getApiSystemStatsHandler = defineHandler({ response: SystemStatsResponseSchema })

export const getApiTagsHandler = defineHandler({
  query: z.object({
    prefix: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order: z.enum(['count_desc', 'name_asc']).default('count_desc').exactOptional(),
    include_zero: z.stringbool().default(false).exactOptional(),
    include_public: z.stringbool().default(true).exactOptional(),
  }),
  response: ListTagsResponseSchema,
})

export const getApiTasksHandler = defineHandler({
  query: z.object({
    task_name: z.string().exactOptional(),
    idempotency_key: z.string().exactOptional(),
    status: z.string().exactOptional(),
    created_after: z.iso.datetime({ offset: true }).exactOptional(),
    created_before: z.iso.datetime({ offset: true }).exactOptional(),
    sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
  }),
  response: TasksListResponseSchema,
})

export const getApiTasksTaskIdHandler = defineHandler({
  param: z.object({ task_id: z.uuid() }),
  response: TaskResponseSchema,
})

export const postApiUploadImageHandler = defineHandler({
  form: z.object({
    image: z.file().meta({ description: 'The image file to upload' }),
    overwrite: z
      .string()
      .meta({ description: 'Whether to overwrite existing file (true/false)' })
      .exactOptional(),
    subfolder: z.string().meta({ description: 'Optional subfolder path' }).exactOptional(),
    type: z.string().meta({ description: 'Upload type (defaults to "output")' }).exactOptional(),
  }),
  response: z.object({
    name: z.string().meta({ description: 'Filename of the uploaded image' }).exactOptional(),
    subfolder: z
      .string()
      .meta({ description: 'Subfolder path where image was saved' })
      .exactOptional(),
    type: z.string().meta({ description: 'Type of upload (e.g., "output")' }).exactOptional(),
  }),
})

export const postApiUploadMaskHandler = defineHandler({
  form: z.object({
    image: z.file().meta({ description: 'The mask image file to upload' }),
    original_ref: z
      .string()
      .meta({ description: 'JSON string containing reference to the original image' }),
  }),
  response: z.object({
    name: z.string().meta({ description: 'Filename of the uploaded mask' }).exactOptional(),
    subfolder: z
      .string()
      .meta({ description: 'Subfolder path where mask was saved' })
      .exactOptional(),
    type: z.string().meta({ description: 'Type of upload (e.g., "output")' }).exactOptional(),
  }),
})

export const getApiUserHandler = defineHandler({ response: UserResponseSchema })

export const getApiUserdataHandler = defineHandler({
  query: z.object({
    dir: z.string().exactOptional(),
    recurse: z.stringbool().default(false).exactOptional(),
    split: z.stringbool().default(false).exactOptional(),
    full_info: z.stringbool().default(false).exactOptional(),
  }),
  response: GetUserDataResponseFullSchema,
})

export const getApiUserdataFileHandler = defineHandler({ param: z.object({ file: z.string() }) })

export const postApiUserdataFileHandler = defineHandler({
  param: z.object({ file: z.string() }),
  query: z.object({
    overwrite: z.enum(['true', 'false']).default('true').exactOptional(),
    full_info: z.enum(['true', 'false']).default('false').exactOptional(),
  }),
  response: UserDataResponseFullSchema,
})

export const deleteApiUserdataFileHandler = defineHandler({ param: z.object({ file: z.string() }) })

export const postApiUserdataFileMoveDestHandler = defineHandler({
  param: z.object({ file: z.string(), dest: z.string() }),
  query: z.object({ overwrite: z.enum(['true', 'false']).default('true').exactOptional() }),
  response: UserDataResponseFullSchema,
})

export const getApiUserdataFilePublishHandler = defineHandler({
  param: z.object({ file: z.string() }),
  response: WorkflowPublishInfoSchema,
})

export const postApiUserdataFilePublishHandler = defineHandler({
  param: z.object({ file: z.string() }),
  json: PublishWorkflowAssetsRequestSchema,
  response: WorkflowPublishInfoSchema,
})

export const getApiUsersHandler = defineHandler({
  response: z.object({
    migrated: z
      .boolean()
      .meta({ description: 'Whether user data has been migrated (always true in cloud)' }),
    storage: z
      .string()
      .meta({ description: 'Where user data is stored (always "server" in cloud)' }),
  }),
})

export const getApiVhsQueryvideoHandler = defineHandler({
  query: z.object({ filename: z.string() }),
  response: z.object({
    source: z
      .object({
        duration: z.number().meta({ description: 'Duration in seconds' }),
        fps: z.number().meta({ description: 'Frames per second' }),
        frames: z.int().meta({ description: 'Total frame count' }),
        size: z.array(z.int()).length(2).meta({ description: '[width, height] in pixels' }),
      })
      .meta({ description: 'Source video metadata' }),
  }),
})

export const getApiViewHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    workflow: z.string().exactOptional(),
    timestamp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(64).max(1024),
      )
      .meta({ examples: [256] })
      .exactOptional(),
  }),
})

export const getApiWorkflowTemplatesHandler = defineHandler({
  response: z.object({}).meta({ description: 'Empty object for workflow templates' }),
})

export const getApiWorkflowsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    name: z.string().exactOptional(),
    default_view: z.enum(['workflow', 'app']).exactOptional(),
    sort: z.enum(['create_time', 'update_time', 'name']).default('create_time').exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: WorkflowListResponseSchema,
})

export const postApiWorkflowsHandler = defineHandler({
  json: CreateWorkflowRequestSchema,
  response: WorkflowResponseSchema,
})

export const getApiWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflow_id: z.string() }),
  response: WorkflowResponseSchema,
})

export const deleteApiWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflow_id: z.string() }),
})

export const patchApiWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflow_id: z.string() }),
  json: UpdateWorkflowRequestSchema,
  response: WorkflowResponseSchema,
})

export const getApiWorkflowsWorkflowIdContentHandler = defineHandler({
  param: z.object({ workflow_id: z.string() }),
  response: WorkflowVersionContentResponseSchema,
})

export const postApiWorkflowsWorkflowIdForkHandler = defineHandler({
  param: z.object({ workflow_id: z.string() }),
  json: ForkWorkflowRequestSchema,
  response: WorkflowResponseSchema,
})

export const postApiWorkflowsWorkflowIdVersionsHandler = defineHandler({
  param: z.object({ workflow_id: z.string() }),
  json: CreateWorkflowVersionRequestSchema,
  response: WorkflowVersionResponseSchema,
})

export const getApiWorkflowsPublishedShareIdHandler = defineHandler({
  param: z.object({ share_id: z.string() }),
  response: PublishedWorkflowDetailSchema,
})

export const getHealthHandler = defineHandler({})

export const getInternalFolderPathsHandler = defineHandler({
  response: z
    .record(z.string(), z.array(z.array(z.string())))
    .meta({ description: 'Map of folder type name to list of path entries' }),
})

export const getInternalLogsHandler = defineHandler({})

export const getInternalLogsRawHandler = defineHandler({
  response: z.object({
    entries: z
      .array(
        z.object({
          m: z.string().meta({ description: 'Message' }).exactOptional(),
          t: z.number().meta({ description: 'Timestamp' }).exactOptional(),
        }),
      )
      .exactOptional(),
    size: z
      .object({ cols: z.int().exactOptional(), rows: z.int().exactOptional() })
      .exactOptional(),
  }),
})

export const patchInternalLogsSubscribeHandler = defineHandler({
  json: z.object({
    clientId: z.string().meta({ description: 'WebSocket client ID' }),
    enabled: z.boolean().meta({ description: 'Enable or disable log streaming for this client' }),
  }),
})
