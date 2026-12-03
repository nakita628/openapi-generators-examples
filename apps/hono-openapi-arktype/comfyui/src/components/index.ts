import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AssetSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the asset was created'),
  'display_name?': type('string | null').describe(
    'Display name of the asset. Mirrors name for backwards compatibility.',
  ),
  'hash?': type('string')
    .and(/^blake3:[a-f0-9]{64}$/)
    .describe('Blake3 hash of the asset content.'),
  id: type('string.uuid').describe('Unique identifier for the asset'),
  'is_immutable?': type('boolean').describe(
    'Whether this asset is immutable (cannot be modified or deleted)',
  ),
  'job_id?': type('string.uuid | null').describe(
    'ID of the job that created this asset, if available',
  ),
  'last_access_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the asset was last accessed'),
  'loader_path?': type('string | null').describe(
    'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
  ),
  'metadata?': type('unknown').describe(
    'System-managed metadata from download sources (HuggingFace, CivitAI, etc.) - read-only, not user-modifiable',
  ),
  'mime_type?': type('string').describe('MIME type of the asset'),
  name: type('string').describe('Name of the asset file'),
  'preview_id?': type('string.uuid | null').describe('ID of the preview asset if available'),
  'preview_url?': type('string.url').describe('URL for asset preview/thumbnail'),
  'short_url?': type('string | null').describe(
    "Durable, owner-gated short link to this asset's content (relative `/api/s/{id}` path). Stable across the underlying signed URL's expiry — resolving it re-mints a fresh signed URL on every request — so it is safe to persist or share into chat, unlike `preview_url`. Only the minting user can resolve it. Omitted when the short-link surface is disabled or the asset has no resolvable content hash.",
  ),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Size of the asset in bytes'),
  'tags?': type('string[]').describe('Tags associated with the asset'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the asset was last updated'),
  'user_metadata?': type('unknown').describe('Custom user metadata for the asset'),
})
  .describe('Represents a user-owned asset (image, video, or other generated output).')
  .configure({ ref: 'Asset' })

export type Asset = typeof AssetSchema.infer

export const AssetCreatedSchema = type(AssetSchema)
  .and(
    type({
      created_new: type('boolean').describe(
        'Whether this was a new asset creation (true) or returned existing (false)',
      ),
    }),
  )
  .describe('Response returned when a new asset is successfully created.')
  .configure({ ref: 'AssetCreated' })

export type AssetCreated = typeof AssetCreatedSchema.infer

export const AssetInfoSchema = type({
  id: type('string').describe('Asset identifier.'),
  in_library: type('boolean').describe('Whether the caller already owns this asset.'),
  model: type('boolean').describe('Whether this asset is a model.'),
  name: 'string',
  preview_url: type('string').describe('Signed URL for previewing the asset.'),
  public: type('boolean').describe('Whether this is a public (platform-provided) asset.'),
  storage_url: 'string',
})
  .describe('Lightweight asset reference used in workflow publishing payloads.')
  .configure({ ref: 'AssetInfo' })

export type AssetInfo = typeof AssetInfoSchema.infer

export const AssetTagHistogramResponseSchema = type({
  tag_counts: type({ '[string]': 'number.integer' }).describe(
    'Map of tag names to their occurrence counts on matching assets',
  ),
})
  .describe('Histogram of tag counts used for refining asset search results.')
  .configure({ ref: 'AssetTagHistogramResponse' })

export type AssetTagHistogramResponse = typeof AssetTagHistogramResponseSchema.infer

export const AssetUpdatedSchema = type({
  'display_name?': type('string | null').describe(
    'Display name of the asset. Mirrors name for backwards compatibility.',
  ),
  'hash?': type('string')
    .and(/^blake3:[a-f0-9]{64}$/)
    .describe('Blake3 hash of the asset content.'),
  id: type('string.uuid').describe('Asset ID'),
  'job_id?': type('string.uuid | null').describe(
    'ID of the job that created this asset, if available',
  ),
  'loader_path?': type('string | null').describe(
    'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
  ),
  'mime_type?': type('string').describe('Updated MIME type of the asset'),
  'name?': type('string').describe('Updated name of the asset'),
  'tags?': type('string[]').describe('Tags associated with the asset'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the update'),
  'user_metadata?': type('unknown').describe('Updated custom metadata'),
})
  .describe('Response returned when an existing asset is successfully updated.')
  .configure({ ref: 'AssetUpdated' })

export type AssetUpdated = typeof AssetUpdatedSchema.infer

export const ChurnkeyAuthResponseSchema = type({
  auth_hash: type('string').describe('Hex-encoded HMAC-SHA256(customer_id, CHURNKEY_HMAC_SECRET)'),
  customer_id: type('string').describe('Stripe customer ID for the workspace'),
  mode: type("'live' | 'test' | 'sandbox'").describe(
    'Churnkey environment matching the configured app',
  ),
})
  .describe(
    "Credentials the Churnkey embed requires to launch the cancel flow.\n`auth_hash` is hex-encoded HMAC-SHA256 of `customer_id` signed with the\nserver's CHURNKEY_HMAC_SECRET; it is bound to that single customer ID\nand must not be reused for other customers.\n",
  )
  .configure({ ref: 'ChurnkeyAuthResponse' })

export type ChurnkeyAuthResponse = typeof ChurnkeyAuthResponseSchema.infer

export const CreateWorkflowRequestSchema = type({
  'default_view?': type("'workflow' | 'app'").describe('Default view mode'),
  'description?': type('string').describe('Description of the workflow'),
  'forked_from_workflow_id?': type('string').describe('ID of the source workflow if forked'),
  'forked_from_workflow_version_id?': type('string').describe(
    'ID of the source workflow version if forked',
  ),
  'name?': type('string').describe('Display name for the workflow'),
  workflow_json: type('unknown').describe('The ComfyUI workflow JSON'),
})
  .describe('Request body for creating a new saved workflow.')
  .configure({ ref: 'CreateWorkflowRequest' })

export type CreateWorkflowRequest = typeof CreateWorkflowRequestSchema.infer

export const CreateWorkflowVersionRequestSchema = type({
  base_version: type('number.integer').describe(
    'The version number this change is based on (for optimistic concurrency)',
  ),
  workflow_json: type('unknown').describe('The updated ComfyUI workflow JSON'),
})
  .describe('Request body for creating a new version of a saved workflow.')
  .configure({ ref: 'CreateWorkflowVersionRequest' })

export type CreateWorkflowVersionRequest = typeof CreateWorkflowVersionRequestSchema.infer

export const DeployToCloudErrorSchema = type({
  error:
    "'offline' | 'multiple_credentials' | 'invalid_api_key_format' | 'invalid_body' | 'missing_credentials' | 'unauthorized' | 'too_large' | 'too_many_bundles' | 'builder_rejected' | 'builder_unavailable' | 'builder_busy'",
  'message?': type('string').describe(
    'Human-readable detail, present for invalid_body and builder_rejected.',
  ),
})
  .describe(
    "Error body of local ComfyUI's /api/deploy/* routes. Branch on `error`, never on `message`.",
  )
  .configure({ ref: 'DeployToCloudError' })

export type DeployToCloudError = typeof DeployToCloudErrorSchema.infer

export const ErrorResponseSchema = type({
  code: 'string',
  'details?': type('unknown').describe(
    'Optional open object carrying structured, machine-readable context about the error (e.g. offending field names, validation specifics). Absent for most errors; consumers must not assume any particular shape.',
  ),
  message: 'string',
})
  .describe('Standard error response with a machine-readable code and human-readable message.')
  .configure({ ref: 'ErrorResponse' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const ExecutionErrorSchema = type({
  current_inputs: type('unknown').describe(
    'Input values at time of failure (empty object if not available)',
  ),
  current_outputs: type('unknown').describe(
    'Output values at time of failure (empty object if not available)',
  ),
  exception_message: type('string').describe('Human-readable error message'),
  exception_type: type('string').describe('Python exception type (e.g., "RuntimeError")'),
  node_id: type('string').describe('ID of the node that failed'),
  node_type: type('string').describe('Type name of the node (e.g., "KSampler")'),
  traceback: type('string[]').describe('Array of traceback lines (empty array if not available)'),
})
  .describe('Detailed execution error information from ComfyUI')
  .configure({ ref: 'ExecutionError' })

export type ExecutionError = typeof ExecutionErrorSchema.infer

export const FeedbackRequestSchema = type({
  'content?': type('string').describe('The feedback content or message'),
  'metadata?': type('unknown').describe('Additional metadata about the feedback'),
  'rating?': type('number.integer >= 1 & number.integer <= 5').describe(
    "User's rating of ComfyUI Cloud experience (1-5 stars)",
  ),
  type: type("'missing_nodes' | 'general' | 'missing_models'").describe(
    'Type of feedback being submitted',
  ),
})
  .describe('Request to submit user feedback')
  .configure({ ref: 'FeedbackRequest' })

export type FeedbackRequest = typeof FeedbackRequestSchema.infer

export const FeedbackResponseSchema = type({})
  .describe('Response after submitting feedback')
  .configure({ ref: 'FeedbackResponse' })

export type FeedbackResponse = typeof FeedbackResponseSchema.infer

export const ForkWorkflowRequestSchema = type({
  'name?': type('string').describe('Name for the forked workflow'),
  source_version: type('number.integer').describe('Version number to fork from'),
})
  .describe("Request body for forking an existing workflow into the user's account.")
  .configure({ ref: 'ForkWorkflowRequest' })

export type ForkWorkflowRequest = typeof ForkWorkflowRequestSchema.infer

export const GetUserDataResponseFullFileSchema = type({
  'modified?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('UNIX timestamp of the last modification in milliseconds.'),
  'path?': type('string').describe('File name or path relative to the user directory.'),
  'size?': type('number.integer').describe('File size in bytes.'),
})
  .describe('Individual file entry within a full user data response.')
  .configure({ ref: 'GetUserDataResponseFullFile' })

export type GetUserDataResponseFullFile = typeof GetUserDataResponseFullFileSchema.infer

export const GetUserDataResponseFullSchema = type(GetUserDataResponseFullFileSchema)
  .array()
  .describe(
    'List of user data file entries (each with path, size, and modification time) returned when full_info=true.',
  )
  .configure({ ref: 'GetUserDataResponseFull' })

export type GetUserDataResponseFull = typeof GetUserDataResponseFullSchema.infer

export const GlobalSubgraphDataSchema = type({
  data: type('string').describe('The full subgraph JSON data as a string'),
  info: type({
    node_pack: type('string').describe('The node pack/module that provides this subgraph'),
  }).describe('Additional information about the subgraph'),
  name: type('string').describe('Display name of the subgraph blueprint'),
  source: type('string').describe(
    'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
  ),
})
  .describe('Full data for a global subgraph blueprint')
  .configure({ ref: 'GlobalSubgraphData' })

export type GlobalSubgraphData = typeof GlobalSubgraphDataSchema.infer

export const GlobalSubgraphInfoSchema = type({
  'data?': type('string').describe('The full subgraph JSON data (may be empty in list view)'),
  info: type({
    node_pack: type('string').describe('The node pack/module that provides this subgraph'),
  }).describe('Additional information about the subgraph'),
  name: type('string').describe('Display name of the subgraph blueprint'),
  source: type('string').describe(
    'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
  ),
})
  .describe('Metadata for a global subgraph blueprint (without full data)')
  .configure({ ref: 'GlobalSubgraphInfo' })

export type GlobalSubgraphInfo = typeof GlobalSubgraphInfoSchema.infer

export const HistoryDetailEntrySchema = type({
  'meta?': type('unknown').describe('Metadata about the execution and nodes'),
  'outputs?': type('unknown').describe(
    'Output data from execution (generated images, files, etc.)',
  ),
  'prompt?': type({
    'extra_data?': type('unknown').describe('Additional execution data'),
    'outputs_to_execute?': type('string[]').describe('Output nodes to execute'),
    'priority?': type('number').describe('Execution priority'),
    'prompt?': type('unknown').describe('The workflow nodes'),
    'prompt_id?': type('string').describe('The prompt ID'),
  }).describe('Full prompt execution data'),
  'status?': type('unknown').describe('Execution status and timeline information'),
})
  .describe('History entry with full prompt data')
  .configure({ ref: 'HistoryDetailEntry' })

export type HistoryDetailEntry = typeof HistoryDetailEntrySchema.infer

export const HistoryDetailResponseSchema = type({ '[string]': HistoryDetailEntrySchema })
  .describe(
    'Detailed execution history response for a specific prompt.\nReturns a dictionary with prompt_id as key and full history data as value.\n',
  )
  .configure({ ref: 'HistoryDetailResponse' })

export type HistoryDetailResponse = typeof HistoryDetailResponseSchema.infer

export const HistoryEntrySchema = type({
  'create_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Job creation timestamp (Unix timestamp in milliseconds)'),
  'meta?': type('unknown').describe('Metadata about the execution and nodes'),
  'outputs?': type('unknown').describe(
    'Output data from execution (generated images, files, etc.)',
  ),
  'prompt?': type({
    'extra_data?': type('unknown').describe(
      'Additional execution data (workflow removed from extra_pnginfo)',
    ),
    'priority?': type('number').describe('Execution priority'),
    'prompt_id?': type('string').describe('The prompt ID'),
  }).describe('Filtered prompt execution data (lightweight format)'),
  prompt_id: type('string').describe('Unique identifier for this prompt execution'),
  'status?': type('unknown').describe('Execution status and timeline information'),
  'workflow_id?': type('string').describe('UUID identifying the workflow graph definition'),
})
  .describe('History entry with prompt_id and execution data')
  .configure({ ref: 'HistoryEntry' })

export type HistoryEntry = typeof HistoryEntrySchema.infer

export const HistoryManageRequestSchema = type({
  'clear?': type('boolean').describe('If true, clear all history for the authenticated user'),
  'delete?': type('string[]').describe('Array of job IDs to delete from history'),
  '+': 'reject',
})
  .describe('Request to manage history operations')
  .configure({ ref: 'HistoryManageRequest' })

export type HistoryManageRequest = typeof HistoryManageRequestSchema.infer

export const HistoryResponseSchema = type({
  history: type(HistoryEntrySchema)
    .array()
    .describe('Array of history entries ordered by creation time (newest first)'),
})
  .describe(
    'Execution history response with history array.\nReturns an object with a "history" key containing an array of history entries.\nEach entry includes prompt_id as a property along with execution data.\n',
  )
  .configure({ ref: 'HistoryResponse' })

export type HistoryResponse = typeof HistoryResponseSchema.infer

export const JobOutputAssetSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the asset was created'),
  'hash?': type('string')
    .and(/^blake3:[a-f0-9]{64}$/)
    .describe('Blake3 hash of the asset content.'),
  id: type('string.uuid').describe('Unique identifier for the asset'),
  'mime_type?': type('string').describe('MIME type of the asset'),
  name: type('string').describe('Name of the asset file'),
  'node_id?': type('string | null').describe(
    'ID of the workflow node that produced this asset, if known',
  ),
  'output_index?': type('number.integer | null').describe(
    "Zero-based index of this asset within the node's output slot, if known",
  ),
  'output_key?': type('string | null').describe(
    'Output slot key under the producing node (e.g. "images"), if known',
  ),
  'preview_url?': type('string').describe('Relative URL for asset preview/thumbnail'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Size of the asset in bytes'),
})
  .describe(
    "An asset produced by a job, enriched with the per-output node context\n(`node_id`, `output_key`, `output_index`) correlated from the job's\nexecution outputs by content hash. The node-context fields are null\nwhen the asset cannot be matched to an output entry.\n",
  )
  .configure({ ref: 'JobOutputAsset' })

export type JobOutputAsset = typeof JobOutputAssetSchema.infer

export const PaginationInfoSchema = type({
  has_more: type('boolean').describe('Whether more items are available beyond this page'),
  limit: type('number.integer >= 1').describe('Items per page'),
  'next_cursor?': type('string').describe(
    'Opaque cursor for the next page. Pass this value as the `after`\nquery parameter on the next request. Empty or absent when there\nare no more results.\n',
  ),
  offset: type('number.integer >= 0').describe(
    'Current offset (0-based). Deprecated: use cursor-based pagination.',
  ),
  total: type('number.integer >= 0').describe(
    'Total number of items matching filters (may be 0 when using cursor pagination)',
  ),
})
  .describe(
    'Pagination metadata included in list responses. Supports both legacy\noffset/limit pagination and cursor-based pagination. When cursor-based\npagination is used, `next_cursor` is the primary pagination token and\n`offset`/`total` may be zero.\n',
  )
  .configure({ ref: 'PaginationInfo' })

export type PaginationInfo = typeof PaginationInfoSchema.infer

export const JobAssetsResponseSchema = type({
  assets: type(JobOutputAssetSchema)
    .array()
    .describe("The job's output assets for the requested page (empty when the job produced none)"),
  job_id: type('string.uuid').describe('ID of the job these assets belong to'),
  pagination: PaginationInfoSchema,
})
  .describe('Paginated list of the assets produced by a single job.')
  .configure({ ref: 'JobAssetsResponse' })

export type JobAssetsResponse = typeof JobAssetsResponseSchema.infer

export const JobCancelResponseSchema = type({
  cancelled: type('boolean').describe(
    'True when a cancel event was successfully dispatched by this call.\nFalse when the job was already in a terminal or cancelling state,\nin which case the call is a no-op (still 200 — idempotent).\n',
  ),
})
  .describe(
    'Response for POST /api/jobs/{job_id}/cancel. Returned on both fresh cancels and idempotent no-ops.',
  )
  .configure({ ref: 'JobCancelResponse' })

export type JobCancelResponse = typeof JobCancelResponseSchema.infer

export const JobDetailResponseSchema = type({
  create_time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Job creation timestamp (Unix timestamp in milliseconds)'),
  'execution_end_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
    ),
  'execution_error?': ExecutionErrorSchema.describe(
    'Detailed execution error from ComfyUI (only for failed jobs with structured error data)',
  ),
  'execution_meta?': type('unknown').describe(
    'Node-level execution metadata (only for terminal states)',
  ),
  'execution_start_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Workflow execution start timestamp (Unix milliseconds, only present once execution has started)',
    ),
  'execution_status?': type('unknown').describe(
    'ComfyUI execution status and timeline (only for terminal states)',
  ),
  id: type('string.uuid').describe('Unique job identifier'),
  'outputs?': type('unknown').describe(
    'Full outputs object from ComfyUI (only for terminal states)',
  ),
  'outputs_count?': type('number.integer').describe(
    'Total number of output files (omitted for non-terminal states)',
  ),
  'preview_output?': type('unknown').describe('Primary preview output (only for terminal states)'),
  'previewable_outputs_count?': type('number.integer').describe(
    'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
  ),
  status: type("'pending' | 'in_progress' | 'completed' | 'failed' | 'cancelled'").describe(
    'User-friendly job status',
  ),
  update_time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last update timestamp (Unix timestamp in milliseconds)'),
  'user_id?': type('string').describe(
    "ID of the user that owns this job (see the `workspace_id`\ndescription above for why this is always the caller's own id\non a successful response).\n",
  ),
  'workflow?': type('unknown').describe(
    'Full ComfyUI workflow (10-100KB, omitted if not available).\n\nSensitive credentials are redacted before the response is returned:\n`extra_data.api_key_comfy_org`, when present, is replaced with the\nliteral string `"[REDACTED]"`. The field is preserved (not removed)\nso existence checks still pass, but the value is not usable.\n',
  ),
  'workflow_id?': type('string').describe('UUID identifying the workflow graph definition'),
  'workflow_version_id?': type('string').describe(
    "UUID of the cloud workflow version this job is pinned to, if the\nsubmission carried one (see PromptRequest's workflow_version_id).\nAbsent for jobs submitted without that association, including\nevery job submitted through the public API v2 today.\n",
  ),
  'workspace_id?': type('string').describe(
    "ID of the workspace that owns this job. A successful (200)\nresponse from this operation is only ever returned for the\ncaller's own job (see this operation's ownership-scoped\nquery), so this is always the caller's own workspace —\nconsumers that also need to correlate this job to its\nlive-progress broadcast channel (workspace+user scoped; see\nthe internal common/gateways/broadcast package) can use this\nvalue directly rather than resolving their own identity a\nsecond way.\n",
  ),
})
  .describe('Full job details including workflow and outputs')
  .configure({ ref: 'JobDetailResponse' })

export type JobDetailResponse = typeof JobDetailResponseSchema.infer

export const JobEntrySchema = type({
  create_time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Job creation timestamp (Unix timestamp in milliseconds)'),
  'execution_end_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
    ),
  'execution_error?': ExecutionErrorSchema.describe(
    'Detailed execution error from ComfyUI (only for failed jobs with structured error data)',
  ),
  'execution_start_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Workflow execution start timestamp (Unix milliseconds, only present for terminal states)',
    ),
  id: type('string.uuid').describe('Unique job identifier'),
  'outputs_count?': type('number.integer').describe(
    'Total number of output files (omitted for non-terminal states)',
  ),
  'preview_output?': type('unknown').describe(
    'Primary preview output (only present for terminal states)',
  ),
  'previewable_outputs_count?': type('number.integer').describe(
    'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
  ),
  status: type("'pending' | 'in_progress' | 'completed' | 'failed' | 'cancelled'").describe(
    'User-friendly job status',
  ),
  'workflow_id?': type('string').describe('UUID identifying the workflow graph definition'),
})
  .describe('Lightweight job data for list views (workflow and full outputs excluded)')
  .configure({ ref: 'JobEntry' })

export type JobEntry = typeof JobEntrySchema.infer

export const JobStatusResponseSchema = type({
  'assigned_inference?': type('string | null').describe(
    'The inference instance assigned to this job (if any)',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the job was created'),
  'error_message?': type('string | null').describe('Error message if the job failed'),
  id: type('string.uuid').describe('The job ID'),
  'last_state_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the job status was last changed'),
  status: type(
    "'waiting_to_dispatch' | 'pending' | 'in_progress' | 'completed' | 'error' | 'cancelled'",
  ).describe('Current job status'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the job was last updated'),
})
  .describe('Job status information')
  .configure({ ref: 'JobStatusResponse' })

export type JobStatusResponse = typeof JobStatusResponseSchema.infer

export const JobsCancelRequestSchema = type({
  job_ids: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 100'))
    .describe('Job identifiers (UUIDs) to cancel.'),
  '+': 'reject',
})
  .describe('Request to cancel multiple jobs by ID.')
  .configure({ ref: 'JobsCancelRequest' })

export type JobsCancelRequest = typeof JobsCancelRequestSchema.infer

export const JobsCancelResponseSchema = type({
  cancelled: type('string[]').describe(
    'Job IDs for which a cancel event was successfully dispatched by this\ncall. Jobs already in a terminal or cancelling state are idempotently\nskipped and will not appear here.\n',
  ),
})
  .describe('Response for POST /api/jobs/cancel.')
  .configure({ ref: 'JobsCancelResponse' })

export type JobsCancelResponse = typeof JobsCancelResponseSchema.infer

export const JobsListResponseSchema = type({
  jobs: type(JobEntrySchema).array().describe('Array of jobs ordered by specified sort field'),
  pagination: PaginationInfoSchema,
})
  .describe('Paginated list of jobs for the authenticated user.')
  .configure({ ref: 'JobsListResponse' })

export type JobsListResponse = typeof JobsListResponseSchema.infer

export const ListAssetsResponseSchema = type({
  assets: type(AssetSchema).array().describe('List of assets matching the query'),
  has_more: type('boolean').describe('Whether more assets are available beyond this page'),
  'next_cursor?': type('string').describe(
    'Opaque cursor to pass as the `after` query parameter to fetch the\nnext page. Omitted from the response when there are no more results.\n',
  ),
  total: type('number.integer').describe('Total number of assets matching the filters'),
})
  .describe('Paginated list of assets belonging to the authenticated user.')
  .configure({ ref: 'ListAssetsResponse' })

export type ListAssetsResponse = typeof ListAssetsResponseSchema.infer

export const TagInfoSchema = type({
  count: type('number.integer').describe('Number of assets using this tag'),
  name: type('string').describe('Tag name'),
})
  .describe('Metadata for a single tag that can be applied to assets.')
  .configure({ ref: 'TagInfo' })

export type TagInfo = typeof TagInfoSchema.infer

export const ListTagsResponseSchema = type({
  has_more: type('boolean').describe('Whether more tags are available'),
  tags: type(TagInfoSchema).array().describe('List of tags'),
  total: type('number.integer').describe('Total number of tags'),
})
  .describe('Paginated list of available asset tags.')
  .configure({ ref: 'ListTagsResponse' })

export type ListTagsResponse = typeof ListTagsResponseSchema.infer

export const ModelFileSchema = type({
  name: type('string').describe('The filename of the model'),
  pathIndex: type('number.integer').describe('Index of the path where this model is located'),
  size: type('number.integer >= 0').describe('File size in bytes'),
})
  .describe('Represents a model file with metadata')
  .configure({ ref: 'ModelFile' })

export type ModelFile = typeof ModelFileSchema.infer

export const ModelFolderSchema = type({
  folders: type('string[]').describe('List of paths where models of this type are stored'),
  name: type('string').describe('The name of the model folder'),
})
  .describe('Represents a folder containing models')
  .configure({ ref: 'ModelFolder' })

export type ModelFolder = typeof ModelFolderSchema.infer

export const NodeInfoSchema = type({
  'api_node?': type('boolean').describe('Whether this is an API node'),
  'category?': type('string').describe('Category of the node'),
  'deprecated?': type('boolean').describe('Whether the node is deprecated'),
  'description?': type('string').describe('Description of the node'),
  'display_name?': type('string').describe('Display name of the node'),
  'experimental?': type('boolean').describe('Whether the node is experimental'),
  'input?': type('unknown').describe('Input specifications for the node'),
  'input_order?': type({ '[string]': 'string[]' }).describe('Order of inputs for display'),
  'name?': type('string').describe('Internal name of the node'),
  'output?': type('string[]').describe('Output types of the node'),
  'output_is_list?': type('boolean[]').describe('Whether each output is a list'),
  'output_name?': type('string[]').describe('Names of the outputs'),
  'output_node?': type('boolean').describe('Whether this is an output node'),
  'output_tooltips?': type('string[]').describe('Tooltips for outputs'),
  'python_module?': type('string').describe('Python module implementing the node'),
})
  .describe('Metadata describing a single ComfyUI node type and its inputs/outputs.')
  .configure({ ref: 'NodeInfo' })

export type NodeInfo = typeof NodeInfoSchema.infer

export const PromptErrorResponseSchema = type('unknown')
  .describe('Error response for ComfyUI prompt execution.')
  .configure({ ref: 'PromptErrorResponse' })

export type PromptErrorResponse = typeof PromptErrorResponseSchema.infer

export const PromptInfoSchema = type({
  'exec_info?': type({
    'queue_remaining?': type('number.integer').describe('Number of items remaining in the queue'),
  }),
})
  .describe('Metadata about the currently running and queued prompts.')
  .configure({ ref: 'PromptInfo' })

export type PromptInfo = typeof PromptInfoSchema.infer

export const PromptRequestSchema = type({
  'extra_data?': type('unknown').describe('Extra data to be associated with the prompt'),
  'front?': type('boolean').describe('If true, adds the prompt to the front of the queue'),
  'number?': type('number').describe(
    'Priority number for the queue (lower numbers have higher priority)',
  ),
  'partial_execution_targets?': type('string[]').describe('List of node names to execute'),
  prompt: type('unknown').describe('The workflow graph to execute'),
  'workflow_id?': type('string').describe(
    'UUID identifying the cloud workflow entity to associate with this job',
  ),
  'workflow_metadata?': type({ '[string]': 'string' }).describe(
    'Key/values echoed on the json websocket messages of this prompt that carry a `prompt_id`, so a client can tell which of its open workflows a message belongs to. Messages without a `prompt_id`, such as `status`, do not carry it, because a single socket serves every open workflow and such a message has no one owner. The server does not interpret the contents. Limited to 256 bytes serialised; a larger or non-object value is ignored. When this field is omitted, the server falls back to `{workflow_id: extra_data.extra_pnginfo.workflow.id}` if the submitted workflow carries an id, so a client that sends only the workflow gets the same messages. Note the `workflow_id` key a client typically sends here is the graph id from `extra_pnginfo.workflow.id`, which is not the same thing as the `workflow_id` field above.',
  ),
  'workflow_version_id?': type('string').describe(
    'UUID identifying the workflow version to associate with this job',
  ),
})
  .describe('Request body for submitting a ComfyUI workflow prompt for execution.')
  .configure({ ref: 'PromptRequest' })

export type PromptRequest = typeof PromptRequestSchema.infer

export const PromptResponseSchema = type({
  'node_errors?': type('unknown').describe('Any errors in the nodes of the prompt'),
  'number?': type('number').describe('Priority number in the queue'),
  'prompt_id?': type('string.uuid').describe('Unique identifier for the prompt execution'),
})
  .describe('Response returned after successfully queuing a workflow prompt.')
  .configure({ ref: 'PromptResponse' })

export type PromptResponse = typeof PromptResponseSchema.infer

export const PublishWorkflowAssetsRequestSchema = type({
  asset_ids: type('string[]').describe('IDs of assets (inputs and models) to snapshot.'),
})
  .describe('Request body for publishing workflow assets to the Hub.')
  .configure({ ref: 'PublishWorkflowAssetsRequest' })

export type PublishWorkflowAssetsRequest = typeof PublishWorkflowAssetsRequestSchema.infer

export const PublishedWorkflowDetailSchema = type({
  assets: type(AssetInfoSchema)
    .array()
    .describe('Published assets with their library status for the caller.'),
  listed: 'boolean',
  name: type('string').describe('Human-readable workflow name.'),
  'publish_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  share_id: 'string',
  workflow_id: 'string',
  workflow_json: type('unknown').describe('The workflow JSON content at publish time.'),
})
  .describe('Full detail of a publicly published workflow on the Hub.')
  .configure({ ref: 'PublishedWorkflowDetail' })

export type PublishedWorkflowDetail = typeof PublishedWorkflowDetailSchema.infer

export const QueueInfoSchema = type({
  'queue_pending?': type(
    type('unknown[]')
      .and(type('unknown[] == 5'))
      .describe(
        'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
      ),
  )
    .array()
    .describe('Array of pending job items (ordered by creation time, oldest first)'),
  'queue_running?': type(
    type('unknown[]')
      .and(type('unknown[] == 5'))
      .describe(
        'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
      ),
  )
    .array()
    .describe('Array of currently running job items'),
})
  .describe('Queue information with pending and running jobs')
  .configure({ ref: 'QueueInfo' })

export type QueueInfo = typeof QueueInfoSchema.infer

export const QueueManageRequestSchema = type({
  'clear?': type('boolean').describe('If true, clear all pending jobs from the queue'),
  'delete?': type('string[]').describe(
    'Array of job IDs to cancel; pending and running jobs transition to cancelled',
  ),
  '+': 'reject',
})
  .describe('Request to manage queue operations')
  .configure({ ref: 'QueueManageRequest' })

export type QueueManageRequest = typeof QueueManageRequestSchema.infer

export const QueueManageResponseSchema = type({
  'cleared?': type('boolean').describe('Whether the queue was cleared'),
  'deleted?': type('string[]').describe('Array of job IDs that were successfully cancelled'),
})
  .describe('Response after a queue management action (delete or clear).')
  .configure({ ref: 'QueueManageResponse' })

export type QueueManageResponse = typeof QueueManageResponseSchema.infer

export const SystemStatsResponseSchema = type({
  devices: type(
    type({
      name: type('string').describe('Device name'),
      type: type('string').describe('Device type'),
      'vram_free?': type('number').describe('Free VRAM in bytes'),
      'vram_total?': type('number').describe('Total VRAM in bytes'),
    }),
  ).array(),
  system: type({
    argv: type('string[]').describe('Command line arguments'),
    'cloud_version?': type('string').describe('Cloud ingest service version (commit hash)'),
    'comfyui_frontend_version?': type('string').describe(
      'ComfyUI frontend version (commit hash or tag)',
    ),
    comfyui_version: type('string').describe('ComfyUI version'),
    'deploy_environment?': type('string').describe(
      'How this ComfyUI instance is deployed (e.g. cloud, local-git, local-portable, local-desktop)',
    ),
    embedded_python: type('boolean').describe('Whether using embedded Python'),
    os: type('string').describe('Operating system'),
    python_version: type('string').describe('Python version'),
    pytorch_version: type('string').describe('PyTorch version'),
    ram_free: type('number').describe('Free RAM in bytes'),
    ram_total: type('number').describe('Total RAM in bytes'),
    'workflow_templates_version?': type('string').describe('Workflow templates version'),
  }),
})
  .describe('System statistics response')
  .configure({ ref: 'SystemStatsResponse' })

export type SystemStatsResponse = typeof SystemStatsResponseSchema.infer

export const TagsModificationResponseSchema = type({
  'added?': type('string[]').describe('Tags that were successfully added (for add operation)'),
  'already_present?': type('string[]').describe(
    'Tags that were already present (for add operation)',
  ),
  'not_present?': type('string[]').describe('Tags that were not present (for remove operation)'),
  'removed?': type('string[]').describe(
    'Tags that were successfully removed (for remove operation)',
  ),
  total_tags: type('string[]').describe('All tags on the asset after the operation'),
})
  .describe('Response after adding, updating, or removing tags on an asset.')
  .configure({ ref: 'TagsModificationResponse' })

export type TagsModificationResponse = typeof TagsModificationResponseSchema.infer

export const TaskEntrySchema = type({
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When task completed or failed (null if not finished)'),
  create_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Task creation timestamp'),
  id: type('string.uuid').describe('Unique task identifier'),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When task execution started (null if not started)'),
  status: type("'created' | 'running' | 'completed' | 'failed'").describe('Current task status'),
  task_name: type('string').describe('Task type name (e.g., model_upload)'),
})
  .describe('Task data for list views')
  .configure({ ref: 'TaskEntry' })

export type TaskEntry = typeof TaskEntrySchema.infer

export const TaskResponseSchema = type({
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When task completed or failed (null if not finished)'),
  create_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Task creation timestamp'),
  'error_message?': type('string').describe('Error message on failure (null if not failed)'),
  id: type('string.uuid').describe('Unique task identifier'),
  idempotency_key: type('string').describe('Caller-provided key for idempotent task creation'),
  payload: type('unknown').describe('Task input data'),
  'result?': type('unknown').describe('Task output data (null if not completed)'),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When task execution started (null if not started)'),
  status: type("'created' | 'running' | 'completed' | 'failed'").describe('Current task status'),
  task_name: type('string').describe('Task type name (e.g., model_upload)'),
  update_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Task last update timestamp'),
})
  .describe('Full task details including payload and result')
  .configure({ ref: 'TaskResponse' })

export type TaskResponse = typeof TaskResponseSchema.infer

export const TasksListResponseSchema = type({
  pagination: PaginationInfoSchema,
  tasks: type(TaskEntrySchema).array().describe('Array of tasks ordered by create_time'),
})
  .describe('Paginated list of background tasks for the authenticated user.')
  .configure({ ref: 'TasksListResponse' })

export type TasksListResponse = typeof TasksListResponseSchema.infer

export const UpdateWorkflowRequestSchema = type({
  'default_view?': type("'workflow' | 'app'").describe('New default view mode'),
  'description?': type('string').describe('New description'),
  'name?': type('string').describe('New display name'),
})
  .describe('Request body for updating an existing saved workflow.')
  .configure({ ref: 'UpdateWorkflowRequest' })

export type UpdateWorkflowRequest = typeof UpdateWorkflowRequestSchema.infer

export const UserDataResponseFullSchema = type({
  'modified?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('UNIX timestamp of the last modification in milliseconds.'),
  'path?': 'string',
  'size?': 'number.integer',
})
  .describe('User data listing entry with file metadata (path, size, modification time).')
  .configure({ ref: 'UserDataResponseFull' })

export type UserDataResponseFull = typeof UserDataResponseFullSchema.infer

export const UserResponseSchema = type({
  id: type('string').describe('Firebase UID of the authenticated user'),
  status: type('string').describe('User status (always "active" for authenticated users)'),
})
  .describe('User information response')
  .configure({ ref: 'UserResponse' })

export type UserResponse = typeof UserResponseSchema.infer

export const WorkflowForkedFromSchema = type({
  'workflow_id?': 'string',
  'workflow_version_id?': 'string',
})
  .describe('Reference to the parent workflow from which this workflow was forked.')
  .configure({ ref: 'WorkflowForkedFrom' })

export type WorkflowForkedFrom = typeof WorkflowForkedFromSchema.infer

export const WorkflowResponseSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string',
  'default_view?': "'workflow' | 'app'",
  'description?': 'string',
  'forked_from?': WorkflowForkedFromSchema,
  id: 'string',
  latest_version: 'number.integer',
  'name?': 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Full workflow entity including metadata and version history.')
  .configure({ ref: 'WorkflowResponse' })

export type WorkflowResponse = typeof WorkflowResponseSchema.infer

export const WorkflowListResponseSchema = type({
  data: type(WorkflowResponseSchema).array(),
  pagination: PaginationInfoSchema,
})
  .describe('Paginated list of saved workflows.')
  .configure({ ref: 'WorkflowListResponse' })

export type WorkflowListResponse = typeof WorkflowListResponseSchema.infer

export const WorkflowPublishInfoSchema = type({
  assets: type(AssetInfoSchema).array().describe('Published assets (inputs and models).'),
  listed: 'boolean',
  'publish_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  share_id: 'string',
  workflow_id: 'string',
})
  .describe('Publishing metadata for a workflow shared to the Hub.')
  .configure({ ref: 'WorkflowPublishInfo' })

export type WorkflowPublishInfo = typeof WorkflowPublishInfoSchema.infer

export const WorkflowVersionContentResponseSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string',
  'dependency_asset_ids?': 'string[]',
  id: 'string',
  version: 'number.integer',
  workflow_json: 'unknown',
})
  .describe('Full workflow version including the serialized workflow JSON.')
  .configure({ ref: 'WorkflowVersionContentResponse' })

export type WorkflowVersionContentResponse = typeof WorkflowVersionContentResponseSchema.infer

export const WorkflowVersionResponseSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string',
  id: 'string',
  latest_version: 'number.integer',
  version: 'number.integer',
})
  .describe('Metadata for a single workflow version.')
  .configure({ ref: 'WorkflowVersionResponse' })

export type WorkflowVersionResponse = typeof WorkflowVersionResponseSchema.infer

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
