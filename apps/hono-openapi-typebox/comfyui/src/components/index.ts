import { Type, type Static } from 'typebox'

export const AssetSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the asset was created',
    }),
    display_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Display name of the asset. Mirrors name for backwards compatibility.',
        }),
        Type.Null(),
      ]),
    ),
    hash: Type.Optional(
      Type.String({
        pattern: '^blake3:[a-f0-9]{64}$',
        description: 'Blake3 hash of the asset content.',
      }),
    ),
    id: Type.String({ format: 'uuid', description: 'Unique identifier for the asset' }),
    is_immutable: Type.Optional(
      Type.Boolean({
        description: 'Whether this asset is immutable (cannot be modified or deleted)',
      }),
    ),
    job_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'ID of the job that created this asset, if available',
        }),
        Type.Null(),
      ]),
    ),
    last_access_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the asset was last accessed',
      }),
    ),
    loader_path: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Any({
        description:
          'System-managed metadata from download sources (HuggingFace, CivitAI, etc.) - read-only, not user-modifiable',
        readOnly: true,
      }),
    ),
    mime_type: Type.Optional(Type.String({ description: 'MIME type of the asset' })),
    name: Type.String({ description: 'Name of the asset file' }),
    preview_id: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'ID of the preview asset if available' }),
        Type.Null(),
      ]),
    ),
    preview_url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL for asset preview/thumbnail' }),
    ),
    short_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Durable, owner-gated short link to this asset's content (relative `/api/s/{id}` path). Stable across the underlying signed URL's expiry — resolving it re-mints a fresh signed URL on every request — so it is safe to persist or share into chat, unlike `preview_url`. Only the minting user can resolve it. Omitted when the short-link surface is disabled or the asset has no resolvable content hash.",
        }),
        Type.Null(),
      ]),
    ),
    size: Type.Optional(Type.Integer({ description: 'Size of the asset in bytes' })),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags associated with the asset' }),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the asset was last updated',
    }),
    user_metadata: Type.Optional(Type.Any({ description: 'Custom user metadata for the asset' })),
  },
  {
    ref: 'Asset',
    description: 'Represents a user-owned asset (image, video, or other generated output).',
  },
)

export type Asset = Static<typeof AssetSchema>

export const AssetCreatedSchema = Type.Intersect(
  [
    AssetSchema,
    Type.Object({
      created_new: Type.Boolean({
        description: 'Whether this was a new asset creation (true) or returned existing (false)',
      }),
    }),
  ],
  {
    ref: 'AssetCreated',
    description: 'Response returned when a new asset is successfully created.',
  },
)

export type AssetCreated = Static<typeof AssetCreatedSchema>

export const AssetInfoSchema = Type.Object(
  {
    id: Type.String({ description: 'Asset identifier.' }),
    in_library: Type.Boolean({ description: 'Whether the caller already owns this asset.' }),
    model: Type.Boolean({ description: 'Whether this asset is a model.' }),
    name: Type.String(),
    preview_url: Type.String({ description: 'Signed URL for previewing the asset.' }),
    public: Type.Boolean({ description: 'Whether this is a public (platform-provided) asset.' }),
    storage_url: Type.String(),
  },
  {
    ref: 'AssetInfo',
    description: 'Lightweight asset reference used in workflow publishing payloads.',
  },
)

export type AssetInfo = Static<typeof AssetInfoSchema>

export const AssetTagHistogramResponseSchema = Type.Object(
  {
    tag_counts: Type.Record(Type.String(), Type.Integer(), {
      description: 'Map of tag names to their occurrence counts on matching assets',
      examples: [{ checkpoint: 32, lora: 193, vae: 6 }],
    }),
  },
  {
    ref: 'AssetTagHistogramResponse',
    description: 'Histogram of tag counts used for refining asset search results.',
  },
)

export type AssetTagHistogramResponse = Static<typeof AssetTagHistogramResponseSchema>

export const AssetUpdatedSchema = Type.Object(
  {
    display_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Display name of the asset. Mirrors name for backwards compatibility.',
        }),
        Type.Null(),
      ]),
    ),
    hash: Type.Optional(
      Type.String({
        pattern: '^blake3:[a-f0-9]{64}$',
        description: 'Blake3 hash of the asset content.',
      }),
    ),
    id: Type.String({ format: 'uuid', description: 'Asset ID' }),
    job_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'ID of the job that created this asset, if available',
        }),
        Type.Null(),
      ]),
    ),
    loader_path: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
        }),
        Type.Null(),
      ]),
    ),
    mime_type: Type.Optional(Type.String({ description: 'Updated MIME type of the asset' })),
    name: Type.Optional(Type.String({ description: 'Updated name of the asset' })),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags associated with the asset' }),
    ),
    updated_at: Type.String({ format: 'date-time', description: 'Timestamp of the update' }),
    user_metadata: Type.Optional(Type.Any({ description: 'Updated custom metadata' })),
  },
  {
    ref: 'AssetUpdated',
    description: 'Response returned when an existing asset is successfully updated.',
  },
)

export type AssetUpdated = Static<typeof AssetUpdatedSchema>

export const ChurnkeyAuthResponseSchema = Type.Object(
  {
    auth_hash: Type.String({
      description: 'Hex-encoded HMAC-SHA256(customer_id, CHURNKEY_HMAC_SECRET)',
    }),
    customer_id: Type.String({ description: 'Stripe customer ID for the workspace' }),
    mode: Type.Union([Type.Literal('live'), Type.Literal('test'), Type.Literal('sandbox')], {
      description: 'Churnkey environment matching the configured app',
    }),
  },
  {
    ref: 'ChurnkeyAuthResponse',
    description:
      "Credentials the Churnkey embed requires to launch the cancel flow.\n`auth_hash` is hex-encoded HMAC-SHA256 of `customer_id` signed with the\nserver's CHURNKEY_HMAC_SECRET; it is bound to that single customer ID\nand must not be reused for other customers.\n",
  },
)

export type ChurnkeyAuthResponse = Static<typeof ChurnkeyAuthResponseSchema>

export const CreateWorkflowRequestSchema = Type.Object(
  {
    default_view: Type.Optional(
      Type.Union([Type.Literal('workflow'), Type.Literal('app')], {
        description: 'Default view mode',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the workflow' })),
    forked_from_workflow_id: Type.Optional(
      Type.String({ description: 'ID of the source workflow if forked' }),
    ),
    forked_from_workflow_version_id: Type.Optional(
      Type.String({ description: 'ID of the source workflow version if forked' }),
    ),
    name: Type.Optional(Type.String({ description: 'Display name for the workflow' })),
    workflow_json: Type.Any({ description: 'The ComfyUI workflow JSON' }),
  },
  { ref: 'CreateWorkflowRequest', description: 'Request body for creating a new saved workflow.' },
)

export type CreateWorkflowRequest = Static<typeof CreateWorkflowRequestSchema>

export const CreateWorkflowVersionRequestSchema = Type.Object(
  {
    base_version: Type.Integer({
      description: 'The version number this change is based on (for optimistic concurrency)',
    }),
    workflow_json: Type.Any({ description: 'The updated ComfyUI workflow JSON' }),
  },
  {
    ref: 'CreateWorkflowVersionRequest',
    description: 'Request body for creating a new version of a saved workflow.',
  },
)

export type CreateWorkflowVersionRequest = Static<typeof CreateWorkflowVersionRequestSchema>

export const DeployToCloudErrorSchema = Type.Object(
  {
    error: Type.Union([
      Type.Literal('offline'),
      Type.Literal('multiple_credentials'),
      Type.Literal('invalid_api_key_format'),
      Type.Literal('invalid_body'),
      Type.Literal('missing_credentials'),
      Type.Literal('unauthorized'),
      Type.Literal('too_large'),
      Type.Literal('too_many_bundles'),
      Type.Literal('builder_rejected'),
      Type.Literal('builder_unavailable'),
      Type.Literal('builder_busy'),
    ]),
    message: Type.Optional(
      Type.String({
        description: 'Human-readable detail, present for invalid_body and builder_rejected.',
      }),
    ),
  },
  {
    ref: 'DeployToCloudError',
    description:
      "Error body of local ComfyUI's /api/deploy/* routes. Branch on `error`, never on `message`.",
  },
)

export type DeployToCloudError = Static<typeof DeployToCloudErrorSchema>

export const ErrorResponseSchema = Type.Object(
  {
    code: Type.String(),
    details: Type.Optional(
      Type.Any({
        description:
          'Optional open object carrying structured, machine-readable context about the error (e.g. offending field names, validation specifics). Absent for most errors; consumers must not assume any particular shape.',
      }),
    ),
    message: Type.String(),
  },
  {
    ref: 'ErrorResponse',
    description: 'Standard error response with a machine-readable code and human-readable message.',
  },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ExecutionErrorSchema = Type.Object(
  {
    current_inputs: Type.Any({
      description: 'Input values at time of failure (empty object if not available)',
    }),
    current_outputs: Type.Any({
      description: 'Output values at time of failure (empty object if not available)',
    }),
    exception_message: Type.String({ description: 'Human-readable error message' }),
    exception_type: Type.String({ description: 'Python exception type (e.g., "RuntimeError")' }),
    node_id: Type.String({ description: 'ID of the node that failed' }),
    node_type: Type.String({ description: 'Type name of the node (e.g., "KSampler")' }),
    traceback: Type.Array(Type.String(), {
      description: 'Array of traceback lines (empty array if not available)',
    }),
  },
  { ref: 'ExecutionError', description: 'Detailed execution error information from ComfyUI' },
)

export type ExecutionError = Static<typeof ExecutionErrorSchema>

export const FeedbackRequestSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'The feedback content or message' })),
    metadata: Type.Optional(Type.Any({ description: 'Additional metadata about the feedback' })),
    rating: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 5,
        description: "User's rating of ComfyUI Cloud experience (1-5 stars)",
      }),
    ),
    type: Type.Union(
      [Type.Literal('missing_nodes'), Type.Literal('general'), Type.Literal('missing_models')],
      { description: 'Type of feedback being submitted' },
    ),
  },
  { ref: 'FeedbackRequest', description: 'Request to submit user feedback' },
)

export type FeedbackRequest = Static<typeof FeedbackRequestSchema>

export const FeedbackResponseSchema = Type.Object(
  {},
  { ref: 'FeedbackResponse', description: 'Response after submitting feedback' },
)

export type FeedbackResponse = Static<typeof FeedbackResponseSchema>

export const ForkWorkflowRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name for the forked workflow' })),
    source_version: Type.Integer({ description: 'Version number to fork from' }),
  },
  {
    ref: 'ForkWorkflowRequest',
    description: "Request body for forking an existing workflow into the user's account.",
  },
)

export type ForkWorkflowRequest = Static<typeof ForkWorkflowRequestSchema>

export const GetUserDataResponseFullFileSchema = Type.Object(
  {
    modified: Type.Optional(
      Type.Integer({ description: 'UNIX timestamp of the last modification in milliseconds.' }),
    ),
    path: Type.Optional(
      Type.String({ description: 'File name or path relative to the user directory.' }),
    ),
    size: Type.Optional(Type.Integer({ description: 'File size in bytes.' })),
  },
  {
    ref: 'GetUserDataResponseFullFile',
    description: 'Individual file entry within a full user data response.',
  },
)

export type GetUserDataResponseFullFile = Static<typeof GetUserDataResponseFullFileSchema>

export const GetUserDataResponseFullSchema = Type.Array(GetUserDataResponseFullFileSchema, {
  ref: 'GetUserDataResponseFull',
  description:
    'List of user data file entries (each with path, size, and modification time) returned when full_info=true.',
})

export type GetUserDataResponseFull = Static<typeof GetUserDataResponseFullSchema>

export const GlobalSubgraphDataSchema = Type.Object(
  {
    data: Type.String({ description: 'The full subgraph JSON data as a string' }),
    info: Type.Object(
      {
        node_pack: Type.String({ description: 'The node pack/module that provides this subgraph' }),
      },
      { description: 'Additional information about the subgraph' },
    ),
    name: Type.String({ description: 'Display name of the subgraph blueprint' }),
    source: Type.String({
      description:
        'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
    }),
  },
  { ref: 'GlobalSubgraphData', description: 'Full data for a global subgraph blueprint' },
)

export type GlobalSubgraphData = Static<typeof GlobalSubgraphDataSchema>

export const GlobalSubgraphInfoSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({ description: 'The full subgraph JSON data (may be empty in list view)' }),
    ),
    info: Type.Object(
      {
        node_pack: Type.String({ description: 'The node pack/module that provides this subgraph' }),
      },
      { description: 'Additional information about the subgraph' },
    ),
    name: Type.String({ description: 'Display name of the subgraph blueprint' }),
    source: Type.String({
      description:
        'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
    }),
  },
  {
    ref: 'GlobalSubgraphInfo',
    description: 'Metadata for a global subgraph blueprint (without full data)',
  },
)

export type GlobalSubgraphInfo = Static<typeof GlobalSubgraphInfoSchema>

export const HistoryDetailEntrySchema = Type.Object(
  {
    meta: Type.Optional(Type.Any({ description: 'Metadata about the execution and nodes' })),
    outputs: Type.Optional(
      Type.Any({ description: 'Output data from execution (generated images, files, etc.)' }),
    ),
    prompt: Type.Optional(
      Type.Object(
        {
          extra_data: Type.Optional(Type.Any({ description: 'Additional execution data' })),
          outputs_to_execute: Type.Optional(
            Type.Array(Type.String(), { description: 'Output nodes to execute' }),
          ),
          priority: Type.Optional(Type.Number({ description: 'Execution priority' })),
          prompt: Type.Optional(Type.Any({ description: 'The workflow nodes' })),
          prompt_id: Type.Optional(Type.String({ description: 'The prompt ID' })),
        },
        { description: 'Full prompt execution data' },
      ),
    ),
    status: Type.Optional(Type.Any({ description: 'Execution status and timeline information' })),
  },
  { ref: 'HistoryDetailEntry', description: 'History entry with full prompt data' },
)

export type HistoryDetailEntry = Static<typeof HistoryDetailEntrySchema>

export const HistoryDetailResponseSchema = Type.Record(Type.String(), HistoryDetailEntrySchema, {
  ref: 'HistoryDetailResponse',
  description:
    'Detailed execution history response for a specific prompt.\nReturns a dictionary with prompt_id as key and full history data as value.\n',
})

export type HistoryDetailResponse = Static<typeof HistoryDetailResponseSchema>

export const HistoryEntrySchema = Type.Object(
  {
    create_time: Type.Optional(
      Type.Integer({ description: 'Job creation timestamp (Unix timestamp in milliseconds)' }),
    ),
    meta: Type.Optional(Type.Any({ description: 'Metadata about the execution and nodes' })),
    outputs: Type.Optional(
      Type.Any({ description: 'Output data from execution (generated images, files, etc.)' }),
    ),
    prompt: Type.Optional(
      Type.Object(
        {
          extra_data: Type.Optional(
            Type.Any({
              description: 'Additional execution data (workflow removed from extra_pnginfo)',
            }),
          ),
          priority: Type.Optional(Type.Number({ description: 'Execution priority' })),
          prompt_id: Type.Optional(Type.String({ description: 'The prompt ID' })),
        },
        { description: 'Filtered prompt execution data (lightweight format)' },
      ),
    ),
    prompt_id: Type.String({ description: 'Unique identifier for this prompt execution' }),
    status: Type.Optional(Type.Any({ description: 'Execution status and timeline information' })),
    workflow_id: Type.Optional(
      Type.String({ description: 'UUID identifying the workflow graph definition' }),
    ),
  },
  { ref: 'HistoryEntry', description: 'History entry with prompt_id and execution data' },
)

export type HistoryEntry = Static<typeof HistoryEntrySchema>

export const HistoryManageRequestSchema = Type.Object(
  {
    clear: Type.Optional(
      Type.Boolean({ description: 'If true, clear all history for the authenticated user' }),
    ),
    delete: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of job IDs to delete from history' }),
    ),
  },
  {
    ref: 'HistoryManageRequest',
    additionalProperties: false,
    description: 'Request to manage history operations',
  },
)

export type HistoryManageRequest = Static<typeof HistoryManageRequestSchema>

export const HistoryResponseSchema = Type.Object(
  {
    history: Type.Array(HistoryEntrySchema, {
      description: 'Array of history entries ordered by creation time (newest first)',
    }),
  },
  {
    ref: 'HistoryResponse',
    description:
      'Execution history response with history array.\nReturns an object with a "history" key containing an array of history entries.\nEach entry includes prompt_id as a property along with execution data.\n',
  },
)

export type HistoryResponse = Static<typeof HistoryResponseSchema>

export const JobOutputAssetSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the asset was created',
    }),
    hash: Type.Optional(
      Type.String({
        pattern: '^blake3:[a-f0-9]{64}$',
        description: 'Blake3 hash of the asset content.',
      }),
    ),
    id: Type.String({ format: 'uuid', description: 'Unique identifier for the asset' }),
    mime_type: Type.Optional(Type.String({ description: 'MIME type of the asset' })),
    name: Type.String({ description: 'Name of the asset file' }),
    node_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'ID of the workflow node that produced this asset, if known' }),
        Type.Null(),
      ]),
    ),
    output_index: Type.Optional(
      Type.Union([
        Type.Integer({
          description: "Zero-based index of this asset within the node's output slot, if known",
        }),
        Type.Null(),
      ]),
    ),
    output_key: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Output slot key under the producing node (e.g. "images"), if known',
        }),
        Type.Null(),
      ]),
    ),
    preview_url: Type.Optional(
      Type.String({ description: 'Relative URL for asset preview/thumbnail' }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Size of the asset in bytes' })),
  },
  {
    ref: 'JobOutputAsset',
    description:
      "An asset produced by a job, enriched with the per-output node context\n(`node_id`, `output_key`, `output_index`) correlated from the job's\nexecution outputs by content hash. The node-context fields are null\nwhen the asset cannot be matched to an output entry.\n",
  },
)

export type JobOutputAsset = Static<typeof JobOutputAssetSchema>

export const PaginationInfoSchema = Type.Object(
  {
    has_more: Type.Boolean({ description: 'Whether more items are available beyond this page' }),
    limit: Type.Integer({ minimum: 1, description: 'Items per page' }),
    next_cursor: Type.Optional(
      Type.String({
        description:
          'Opaque cursor for the next page. Pass this value as the `after`\nquery parameter on the next request. Empty or absent when there\nare no more results.\n',
      }),
    ),
    offset: Type.Integer({
      minimum: 0,
      description: 'Current offset (0-based). Deprecated: use cursor-based pagination.',
      deprecated: true,
    }),
    total: Type.Integer({
      minimum: 0,
      description: 'Total number of items matching filters (may be 0 when using cursor pagination)',
    }),
  },
  {
    ref: 'PaginationInfo',
    description:
      'Pagination metadata included in list responses. Supports both legacy\noffset/limit pagination and cursor-based pagination. When cursor-based\npagination is used, `next_cursor` is the primary pagination token and\n`offset`/`total` may be zero.\n',
  },
)

export type PaginationInfo = Static<typeof PaginationInfoSchema>

export const JobAssetsResponseSchema = Type.Object(
  {
    assets: Type.Array(JobOutputAssetSchema, {
      description:
        "The job's output assets for the requested page (empty when the job produced none)",
    }),
    job_id: Type.String({ format: 'uuid', description: 'ID of the job these assets belong to' }),
    pagination: PaginationInfoSchema,
  },
  {
    ref: 'JobAssetsResponse',
    description: 'Paginated list of the assets produced by a single job.',
  },
)

export type JobAssetsResponse = Static<typeof JobAssetsResponseSchema>

export const JobCancelResponseSchema = Type.Object(
  {
    cancelled: Type.Boolean({
      description:
        'True when a cancel event was successfully dispatched by this call.\nFalse when the job was already in a terminal or cancelling state,\nin which case the call is a no-op (still 200 — idempotent).\n',
    }),
  },
  {
    ref: 'JobCancelResponse',
    description:
      'Response for POST /api/jobs/{job_id}/cancel. Returned on both fresh cancels and idempotent no-ops.',
  },
)

export type JobCancelResponse = Static<typeof JobCancelResponseSchema>

export const JobDetailResponseSchema = Type.Object(
  {
    create_time: Type.Integer({
      description: 'Job creation timestamp (Unix timestamp in milliseconds)',
    }),
    execution_end_time: Type.Optional(
      Type.Integer({
        description:
          'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
      }),
    ),
    execution_error: Type.Optional(ExecutionErrorSchema),
    execution_meta: Type.Optional(
      Type.Any({ description: 'Node-level execution metadata (only for terminal states)' }),
    ),
    execution_start_time: Type.Optional(
      Type.Integer({
        description:
          'Workflow execution start timestamp (Unix milliseconds, only present once execution has started)',
      }),
    ),
    execution_status: Type.Optional(
      Type.Any({ description: 'ComfyUI execution status and timeline (only for terminal states)' }),
    ),
    id: Type.String({ format: 'uuid', description: 'Unique job identifier' }),
    outputs: Type.Optional(
      Type.Any({ description: 'Full outputs object from ComfyUI (only for terminal states)' }),
    ),
    outputs_count: Type.Optional(
      Type.Integer({
        description: 'Total number of output files (omitted for non-terminal states)',
      }),
    ),
    preview_output: Type.Optional(
      Type.Any({ description: 'Primary preview output (only for terminal states)' }),
    ),
    previewable_outputs_count: Type.Optional(
      Type.Integer({
        description:
          'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('in_progress'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
      ],
      { description: 'User-friendly job status' },
    ),
    update_time: Type.Integer({
      description: 'Last update timestamp (Unix timestamp in milliseconds)',
    }),
    user_id: Type.Optional(
      Type.String({
        description:
          "ID of the user that owns this job (see the `workspace_id`\ndescription above for why this is always the caller's own id\non a successful response).\n",
      }),
    ),
    workflow: Type.Optional(
      Type.Any({
        description:
          'Full ComfyUI workflow (10-100KB, omitted if not available).\n\nSensitive credentials are redacted before the response is returned:\n`extra_data.api_key_comfy_org`, when present, is replaced with the\nliteral string `"[REDACTED]"`. The field is preserved (not removed)\nso existence checks still pass, but the value is not usable.\n',
      }),
    ),
    workflow_id: Type.Optional(
      Type.String({ description: 'UUID identifying the workflow graph definition' }),
    ),
    workflow_version_id: Type.Optional(
      Type.String({
        description:
          "UUID of the cloud workflow version this job is pinned to, if the\nsubmission carried one (see PromptRequest's workflow_version_id).\nAbsent for jobs submitted without that association, including\nevery job submitted through the public API v2 today.\n",
      }),
    ),
    workspace_id: Type.Optional(
      Type.String({
        description:
          "ID of the workspace that owns this job. A successful (200)\nresponse from this operation is only ever returned for the\ncaller's own job (see this operation's ownership-scoped\nquery), so this is always the caller's own workspace —\nconsumers that also need to correlate this job to its\nlive-progress broadcast channel (workspace+user scoped; see\nthe internal common/gateways/broadcast package) can use this\nvalue directly rather than resolving their own identity a\nsecond way.\n",
      }),
    ),
  },
  { ref: 'JobDetailResponse', description: 'Full job details including workflow and outputs' },
)

export type JobDetailResponse = Static<typeof JobDetailResponseSchema>

export const JobEntrySchema = Type.Object(
  {
    create_time: Type.Integer({
      description: 'Job creation timestamp (Unix timestamp in milliseconds)',
    }),
    execution_end_time: Type.Optional(
      Type.Integer({
        description:
          'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
      }),
    ),
    execution_error: Type.Optional(ExecutionErrorSchema),
    execution_start_time: Type.Optional(
      Type.Integer({
        description:
          'Workflow execution start timestamp (Unix milliseconds, only present for terminal states)',
      }),
    ),
    id: Type.String({ format: 'uuid', description: 'Unique job identifier' }),
    outputs_count: Type.Optional(
      Type.Integer({
        description: 'Total number of output files (omitted for non-terminal states)',
      }),
    ),
    preview_output: Type.Optional(
      Type.Any({ description: 'Primary preview output (only present for terminal states)' }),
    ),
    previewable_outputs_count: Type.Optional(
      Type.Integer({
        description:
          'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('in_progress'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
      ],
      { description: 'User-friendly job status' },
    ),
    workflow_id: Type.Optional(
      Type.String({ description: 'UUID identifying the workflow graph definition' }),
    ),
  },
  {
    ref: 'JobEntry',
    description: 'Lightweight job data for list views (workflow and full outputs excluded)',
  },
)

export type JobEntry = Static<typeof JobEntrySchema>

export const JobStatusResponseSchema = Type.Object(
  {
    assigned_inference: Type.Optional(
      Type.Union([
        Type.String({ description: 'The inference instance assigned to this job (if any)' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({ format: 'date-time', description: 'When the job was created' }),
    error_message: Type.Optional(
      Type.Union([Type.String({ description: 'Error message if the job failed' }), Type.Null()]),
    ),
    id: Type.String({ format: 'uuid', description: 'The job ID' }),
    last_state_update: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the job status was last changed' }),
    ),
    status: Type.Union(
      [
        Type.Literal('waiting_to_dispatch'),
        Type.Literal('pending'),
        Type.Literal('in_progress'),
        Type.Literal('completed'),
        Type.Literal('error'),
        Type.Literal('cancelled'),
      ],
      { description: 'Current job status' },
    ),
    updated_at: Type.String({ format: 'date-time', description: 'When the job was last updated' }),
  },
  { ref: 'JobStatusResponse', description: 'Job status information' },
)

export type JobStatusResponse = Static<typeof JobStatusResponseSchema>

export const JobsCancelRequestSchema = Type.Object(
  {
    job_ids: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 100,
      description: 'Job identifiers (UUIDs) to cancel.',
    }),
  },
  {
    ref: 'JobsCancelRequest',
    additionalProperties: false,
    description: 'Request to cancel multiple jobs by ID.',
  },
)

export type JobsCancelRequest = Static<typeof JobsCancelRequestSchema>

export const JobsCancelResponseSchema = Type.Object(
  {
    cancelled: Type.Array(Type.String(), {
      description:
        'Job IDs for which a cancel event was successfully dispatched by this\ncall. Jobs already in a terminal or cancelling state are idempotently\nskipped and will not appear here.\n',
    }),
  },
  { ref: 'JobsCancelResponse', description: 'Response for POST /api/jobs/cancel.' },
)

export type JobsCancelResponse = Static<typeof JobsCancelResponseSchema>

export const JobsListResponseSchema = Type.Object(
  {
    jobs: Type.Array(JobEntrySchema, {
      description: 'Array of jobs ordered by specified sort field',
    }),
    pagination: PaginationInfoSchema,
  },
  { ref: 'JobsListResponse', description: 'Paginated list of jobs for the authenticated user.' },
)

export type JobsListResponse = Static<typeof JobsListResponseSchema>

export const ListAssetsResponseSchema = Type.Object(
  {
    assets: Type.Array(AssetSchema, { description: 'List of assets matching the query' }),
    has_more: Type.Boolean({ description: 'Whether more assets are available beyond this page' }),
    next_cursor: Type.Optional(
      Type.String({
        description:
          'Opaque cursor to pass as the `after` query parameter to fetch the\nnext page. Omitted from the response when there are no more results.\n',
      }),
    ),
    total: Type.Integer({ description: 'Total number of assets matching the filters' }),
  },
  {
    ref: 'ListAssetsResponse',
    description: 'Paginated list of assets belonging to the authenticated user.',
  },
)

export type ListAssetsResponse = Static<typeof ListAssetsResponseSchema>

export const TagInfoSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Number of assets using this tag' }),
    name: Type.String({ description: 'Tag name' }),
  },
  { ref: 'TagInfo', description: 'Metadata for a single tag that can be applied to assets.' },
)

export type TagInfo = Static<typeof TagInfoSchema>

export const ListTagsResponseSchema = Type.Object(
  {
    has_more: Type.Boolean({ description: 'Whether more tags are available' }),
    tags: Type.Array(TagInfoSchema, { description: 'List of tags' }),
    total: Type.Integer({ description: 'Total number of tags' }),
  },
  { ref: 'ListTagsResponse', description: 'Paginated list of available asset tags.' },
)

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const ModelFileSchema = Type.Object(
  {
    name: Type.String({
      description: 'The filename of the model',
      examples: ['model.safetensors'],
    }),
    pathIndex: Type.Integer({
      description: 'Index of the path where this model is located',
      examples: [0],
    }),
    size: Type.Integer({ minimum: 0, description: 'File size in bytes', examples: [1048576] }),
  },
  { ref: 'ModelFile', description: 'Represents a model file with metadata' },
)

export type ModelFile = Static<typeof ModelFileSchema>

export const ModelFolderSchema = Type.Object(
  {
    folders: Type.Array(Type.String(), {
      description: 'List of paths where models of this type are stored',
      examples: [['checkpoints']],
    }),
    name: Type.String({ description: 'The name of the model folder', examples: ['checkpoints'] }),
  },
  { ref: 'ModelFolder', description: 'Represents a folder containing models' },
)

export type ModelFolder = Static<typeof ModelFolderSchema>

export const NodeInfoSchema = Type.Object(
  {
    api_node: Type.Optional(Type.Boolean({ description: 'Whether this is an API node' })),
    category: Type.Optional(Type.String({ description: 'Category of the node' })),
    deprecated: Type.Optional(Type.Boolean({ description: 'Whether the node is deprecated' })),
    description: Type.Optional(Type.String({ description: 'Description of the node' })),
    display_name: Type.Optional(Type.String({ description: 'Display name of the node' })),
    experimental: Type.Optional(Type.Boolean({ description: 'Whether the node is experimental' })),
    input: Type.Optional(Type.Any({ description: 'Input specifications for the node' })),
    input_order: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'Order of inputs for display',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Internal name of the node' })),
    output: Type.Optional(Type.Array(Type.String(), { description: 'Output types of the node' })),
    output_is_list: Type.Optional(
      Type.Array(Type.Boolean(), { description: 'Whether each output is a list' }),
    ),
    output_name: Type.Optional(Type.Array(Type.String(), { description: 'Names of the outputs' })),
    output_node: Type.Optional(Type.Boolean({ description: 'Whether this is an output node' })),
    output_tooltips: Type.Optional(
      Type.Array(Type.String(), { description: 'Tooltips for outputs' }),
    ),
    python_module: Type.Optional(
      Type.String({ description: 'Python module implementing the node' }),
    ),
  },
  {
    ref: 'NodeInfo',
    description: 'Metadata describing a single ComfyUI node type and its inputs/outputs.',
  },
)

export type NodeInfo = Static<typeof NodeInfoSchema>

export const PromptErrorResponseSchema = Type.Any({
  ref: 'PromptErrorResponse',
  description: 'Error response for ComfyUI prompt execution.',
})

export type PromptErrorResponse = Static<typeof PromptErrorResponseSchema>

export const PromptInfoSchema = Type.Object(
  {
    exec_info: Type.Optional(
      Type.Object({
        queue_remaining: Type.Optional(
          Type.Integer({ description: 'Number of items remaining in the queue' }),
        ),
      }),
    ),
  },
  { ref: 'PromptInfo', description: 'Metadata about the currently running and queued prompts.' },
)

export type PromptInfo = Static<typeof PromptInfoSchema>

export const PromptRequestSchema = Type.Object(
  {
    extra_data: Type.Optional(
      Type.Any({ description: 'Extra data to be associated with the prompt' }),
    ),
    front: Type.Optional(
      Type.Boolean({ description: 'If true, adds the prompt to the front of the queue' }),
    ),
    number: Type.Optional(
      Type.Number({
        description: 'Priority number for the queue (lower numbers have higher priority)',
      }),
    ),
    partial_execution_targets: Type.Optional(
      Type.Array(Type.String(), { description: 'List of node names to execute' }),
    ),
    prompt: Type.Any({ description: 'The workflow graph to execute' }),
    workflow_id: Type.Optional(
      Type.String({
        description: 'UUID identifying the cloud workflow entity to associate with this job',
      }),
    ),
    workflow_metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Key/values echoed on the json websocket messages of this prompt that carry a `prompt_id`, so a client can tell which of its open workflows a message belongs to. Messages without a `prompt_id`, such as `status`, do not carry it, because a single socket serves every open workflow and such a message has no one owner. The server does not interpret the contents. Limited to 256 bytes serialised; a larger or non-object value is ignored. When this field is omitted, the server falls back to `{workflow_id: extra_data.extra_pnginfo.workflow.id}` if the submitted workflow carries an id, so a client that sends only the workflow gets the same messages. Note the `workflow_id` key a client typically sends here is the graph id from `extra_pnginfo.workflow.id`, which is not the same thing as the `workflow_id` field above.',
      }),
    ),
    workflow_version_id: Type.Optional(
      Type.String({
        description: 'UUID identifying the workflow version to associate with this job',
      }),
    ),
  },
  {
    ref: 'PromptRequest',
    description: 'Request body for submitting a ComfyUI workflow prompt for execution.',
  },
)

export type PromptRequest = Static<typeof PromptRequestSchema>

export const PromptResponseSchema = Type.Object(
  {
    node_errors: Type.Optional(Type.Any({ description: 'Any errors in the nodes of the prompt' })),
    number: Type.Optional(Type.Number({ description: 'Priority number in the queue' })),
    prompt_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier for the prompt execution' }),
    ),
  },
  {
    ref: 'PromptResponse',
    description: 'Response returned after successfully queuing a workflow prompt.',
  },
)

export type PromptResponse = Static<typeof PromptResponseSchema>

export const PublishWorkflowAssetsRequestSchema = Type.Object(
  {
    asset_ids: Type.Array(Type.String(), {
      description: 'IDs of assets (inputs and models) to snapshot.',
    }),
  },
  {
    ref: 'PublishWorkflowAssetsRequest',
    description: 'Request body for publishing workflow assets to the Hub.',
  },
)

export type PublishWorkflowAssetsRequest = Static<typeof PublishWorkflowAssetsRequestSchema>

export const PublishedWorkflowDetailSchema = Type.Object(
  {
    assets: Type.Array(AssetInfoSchema, {
      description: 'Published assets with their library status for the caller.',
    }),
    listed: Type.Boolean(),
    name: Type.String({ description: 'Human-readable workflow name.' }),
    publish_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    share_id: Type.String(),
    workflow_id: Type.String(),
    workflow_json: Type.Any({ description: 'The workflow JSON content at publish time.' }),
  },
  {
    ref: 'PublishedWorkflowDetail',
    description: 'Full detail of a publicly published workflow on the Hub.',
  },
)

export type PublishedWorkflowDetail = Static<typeof PublishedWorkflowDetailSchema>

export const QueueInfoSchema = Type.Object(
  {
    queue_pending: Type.Optional(
      Type.Array(
        Type.Array(Type.Any(), {
          minItems: 5,
          maxItems: 5,
          description:
            'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
        }),
        { description: 'Array of pending job items (ordered by creation time, oldest first)' },
      ),
    ),
    queue_running: Type.Optional(
      Type.Array(
        Type.Array(Type.Any(), {
          minItems: 5,
          maxItems: 5,
          description:
            'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
        }),
        { description: 'Array of currently running job items' },
      ),
    ),
  },
  { ref: 'QueueInfo', description: 'Queue information with pending and running jobs' },
)

export type QueueInfo = Static<typeof QueueInfoSchema>

export const QueueManageRequestSchema = Type.Object(
  {
    clear: Type.Optional(
      Type.Boolean({ description: 'If true, clear all pending jobs from the queue' }),
    ),
    delete: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of job IDs to cancel; pending and running jobs transition to cancelled',
      }),
    ),
  },
  {
    ref: 'QueueManageRequest',
    additionalProperties: false,
    description: 'Request to manage queue operations',
  },
)

export type QueueManageRequest = Static<typeof QueueManageRequestSchema>

export const QueueManageResponseSchema = Type.Object(
  {
    cleared: Type.Optional(Type.Boolean({ description: 'Whether the queue was cleared' })),
    deleted: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of job IDs that were successfully cancelled',
      }),
    ),
  },
  {
    ref: 'QueueManageResponse',
    description: 'Response after a queue management action (delete or clear).',
  },
)

export type QueueManageResponse = Static<typeof QueueManageResponseSchema>

export const SystemStatsResponseSchema = Type.Object(
  {
    devices: Type.Array(
      Type.Object({
        name: Type.String({ description: 'Device name' }),
        type: Type.String({ description: 'Device type' }),
        vram_free: Type.Optional(Type.Number({ description: 'Free VRAM in bytes' })),
        vram_total: Type.Optional(Type.Number({ description: 'Total VRAM in bytes' })),
      }),
    ),
    system: Type.Object({
      argv: Type.Array(Type.String(), { description: 'Command line arguments' }),
      cloud_version: Type.Optional(
        Type.String({ description: 'Cloud ingest service version (commit hash)' }),
      ),
      comfyui_frontend_version: Type.Optional(
        Type.String({ description: 'ComfyUI frontend version (commit hash or tag)' }),
      ),
      comfyui_version: Type.String({ description: 'ComfyUI version' }),
      deploy_environment: Type.Optional(
        Type.String({
          description:
            'How this ComfyUI instance is deployed (e.g. cloud, local-git, local-portable, local-desktop)',
        }),
      ),
      embedded_python: Type.Boolean({ description: 'Whether using embedded Python' }),
      os: Type.String({ description: 'Operating system' }),
      python_version: Type.String({ description: 'Python version' }),
      pytorch_version: Type.String({ description: 'PyTorch version' }),
      ram_free: Type.Number({ description: 'Free RAM in bytes' }),
      ram_total: Type.Number({ description: 'Total RAM in bytes' }),
      workflow_templates_version: Type.Optional(
        Type.String({ description: 'Workflow templates version' }),
      ),
    }),
  },
  { ref: 'SystemStatsResponse', description: 'System statistics response' },
)

export type SystemStatsResponse = Static<typeof SystemStatsResponseSchema>

export const TagsModificationResponseSchema = Type.Object(
  {
    added: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags that were successfully added (for add operation)',
      }),
    ),
    already_present: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags that were already present (for add operation)',
      }),
    ),
    not_present: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags that were not present (for remove operation)',
      }),
    ),
    removed: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags that were successfully removed (for remove operation)',
      }),
    ),
    total_tags: Type.Array(Type.String(), {
      description: 'All tags on the asset after the operation',
    }),
  },
  {
    ref: 'TagsModificationResponse',
    description: 'Response after adding, updating, or removing tags on an asset.',
  },
)

export type TagsModificationResponse = Static<typeof TagsModificationResponseSchema>

export const TaskEntrySchema = Type.Object(
  {
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When task completed or failed (null if not finished)',
      }),
    ),
    create_time: Type.String({ format: 'date-time', description: 'Task creation timestamp' }),
    id: Type.String({ format: 'uuid', description: 'Unique task identifier' }),
    started_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When task execution started (null if not started)',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('created'),
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('failed'),
      ],
      { description: 'Current task status' },
    ),
    task_name: Type.String({ description: 'Task type name (e.g., model_upload)' }),
  },
  { ref: 'TaskEntry', description: 'Task data for list views' },
)

export type TaskEntry = Static<typeof TaskEntrySchema>

export const TaskResponseSchema = Type.Object(
  {
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When task completed or failed (null if not finished)',
      }),
    ),
    create_time: Type.String({ format: 'date-time', description: 'Task creation timestamp' }),
    error_message: Type.Optional(
      Type.String({ description: 'Error message on failure (null if not failed)' }),
    ),
    id: Type.String({ format: 'uuid', description: 'Unique task identifier' }),
    idempotency_key: Type.String({
      description: 'Caller-provided key for idempotent task creation',
    }),
    payload: Type.Any({ description: 'Task input data' }),
    result: Type.Optional(Type.Any({ description: 'Task output data (null if not completed)' })),
    started_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When task execution started (null if not started)',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('created'),
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('failed'),
      ],
      { description: 'Current task status' },
    ),
    task_name: Type.String({ description: 'Task type name (e.g., model_upload)' }),
    update_time: Type.String({ format: 'date-time', description: 'Task last update timestamp' }),
  },
  { ref: 'TaskResponse', description: 'Full task details including payload and result' },
)

export type TaskResponse = Static<typeof TaskResponseSchema>

export const TasksListResponseSchema = Type.Object(
  {
    pagination: PaginationInfoSchema,
    tasks: Type.Array(TaskEntrySchema, { description: 'Array of tasks ordered by create_time' }),
  },
  {
    ref: 'TasksListResponse',
    description: 'Paginated list of background tasks for the authenticated user.',
  },
)

export type TasksListResponse = Static<typeof TasksListResponseSchema>

export const UpdateWorkflowRequestSchema = Type.Object(
  {
    default_view: Type.Optional(
      Type.Union([Type.Literal('workflow'), Type.Literal('app')], {
        description: 'New default view mode',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'New description' })),
    name: Type.Optional(Type.String({ description: 'New display name' })),
  },
  {
    ref: 'UpdateWorkflowRequest',
    description: 'Request body for updating an existing saved workflow.',
  },
)

export type UpdateWorkflowRequest = Static<typeof UpdateWorkflowRequestSchema>

export const UserDataResponseFullSchema = Type.Object(
  {
    modified: Type.Optional(
      Type.Integer({ description: 'UNIX timestamp of the last modification in milliseconds.' }),
    ),
    path: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
  },
  {
    ref: 'UserDataResponseFull',
    description: 'User data listing entry with file metadata (path, size, modification time).',
  },
)

export type UserDataResponseFull = Static<typeof UserDataResponseFullSchema>

export const UserResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'Firebase UID of the authenticated user' }),
    status: Type.String({ description: 'User status (always "active" for authenticated users)' }),
  },
  { ref: 'UserResponse', description: 'User information response' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const WorkflowForkedFromSchema = Type.Object(
  { workflow_id: Type.Optional(Type.String()), workflow_version_id: Type.Optional(Type.String()) },
  {
    ref: 'WorkflowForkedFrom',
    description: 'Reference to the parent workflow from which this workflow was forked.',
  },
)

export type WorkflowForkedFrom = Static<typeof WorkflowForkedFromSchema>

export const WorkflowResponseSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    created_by: Type.String(),
    default_view: Type.Optional(Type.Union([Type.Literal('workflow'), Type.Literal('app')])),
    description: Type.Optional(Type.String()),
    forked_from: Type.Optional(WorkflowForkedFromSchema),
    id: Type.String(),
    latest_version: Type.Integer(),
    name: Type.Optional(Type.String()),
    updated_at: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'WorkflowResponse',
    description: 'Full workflow entity including metadata and version history.',
  },
)

export type WorkflowResponse = Static<typeof WorkflowResponseSchema>

export const WorkflowListResponseSchema = Type.Object(
  { data: Type.Array(WorkflowResponseSchema), pagination: PaginationInfoSchema },
  { ref: 'WorkflowListResponse', description: 'Paginated list of saved workflows.' },
)

export type WorkflowListResponse = Static<typeof WorkflowListResponseSchema>

export const WorkflowPublishInfoSchema = Type.Object(
  {
    assets: Type.Array(AssetInfoSchema, { description: 'Published assets (inputs and models).' }),
    listed: Type.Boolean(),
    publish_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    share_id: Type.String(),
    workflow_id: Type.String(),
  },
  {
    ref: 'WorkflowPublishInfo',
    description: 'Publishing metadata for a workflow shared to the Hub.',
  },
)

export type WorkflowPublishInfo = Static<typeof WorkflowPublishInfoSchema>

export const WorkflowVersionContentResponseSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    created_by: Type.String(),
    dependency_asset_ids: Type.Optional(Type.Array(Type.String())),
    id: Type.String(),
    version: Type.Integer(),
    workflow_json: Type.Any(),
  },
  {
    ref: 'WorkflowVersionContentResponse',
    description: 'Full workflow version including the serialized workflow JSON.',
  },
)

export type WorkflowVersionContentResponse = Static<typeof WorkflowVersionContentResponseSchema>

export const WorkflowVersionResponseSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    created_by: Type.String(),
    id: Type.String(),
    latest_version: Type.Integer(),
    version: Type.Integer(),
  },
  { ref: 'WorkflowVersionResponse', description: 'Metadata for a single workflow version.' },
)

export type WorkflowVersionResponse = Static<typeof WorkflowVersionResponseSchema>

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
