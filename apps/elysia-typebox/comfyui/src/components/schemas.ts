import { t } from 'elysia'

export const AssetSchema = t.Object(
  {
    created_at: t.Date({ description: 'Timestamp when the asset was created' }),
    display_name: t.Optional(
      t.Union([
        t.String({
          description: 'Display name of the asset. Mirrors name for backwards compatibility.',
        }),
        t.Null(),
      ]),
    ),
    hash: t.Optional(
      t.String({
        pattern: '^blake3:[a-f0-9]{64}$',
        description: 'Blake3 hash of the asset content.',
      }),
    ),
    id: t.String({ format: 'uuid', description: 'Unique identifier for the asset' }),
    is_immutable: t.Optional(
      t.Boolean({ description: 'Whether this asset is immutable (cannot be modified or deleted)' }),
    ),
    job_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'ID of the job that created this asset, if available',
        }),
        t.Null(),
      ]),
    ),
    last_access_time: t.Optional(
      t.Date({ description: 'Timestamp when the asset was last accessed' }),
    ),
    loader_path: t.Optional(
      t.Union([
        t.String({
          description:
            'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
        }),
        t.Null(),
      ]),
    ),
    metadata: t.ReadonlyOptional(
      t.Object(
        {},
        {
          description:
            'System-managed metadata from download sources (HuggingFace, CivitAI, etc.) - read-only, not user-modifiable',
          readOnly: true,
        },
      ),
    ),
    mime_type: t.Optional(t.String({ description: 'MIME type of the asset' })),
    name: t.String({ description: 'Name of the asset file' }),
    preview_id: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'ID of the preview asset if available' }),
        t.Null(),
      ]),
    ),
    preview_url: t.Optional(
      t.String({ format: 'uri', description: 'URL for asset preview/thumbnail' }),
    ),
    short_url: t.Optional(
      t.Union([
        t.String({
          description:
            "Durable, owner-gated short link to this asset's content (relative `/api/s/{id}` path). Stable across the underlying signed URL's expiry — resolving it re-mints a fresh signed URL on every request — so it is safe to persist or share into chat, unlike `preview_url`. Only the minting user can resolve it. Omitted when the short-link surface is disabled or the asset has no resolvable content hash.",
        }),
        t.Null(),
      ]),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Size of the asset in bytes',
      }),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags associated with the asset' })),
    updated_at: t.Date({ description: 'Timestamp when the asset was last updated' }),
    user_metadata: t.Optional(t.Object({}, { description: 'Custom user metadata for the asset' })),
  },
  { description: 'Represents a user-owned asset (image, video, or other generated output).' },
)

export const AssetCreatedSchema = t.Intersect(
  [
    AssetSchema,
    t.Object({
      created_new: t.Boolean({
        description: 'Whether this was a new asset creation (true) or returned existing (false)',
      }),
    }),
  ],
  { description: 'Response returned when a new asset is successfully created.' },
)

export const AssetInfoSchema = t.Object(
  {
    id: t.String({ description: 'Asset identifier.' }),
    in_library: t.Boolean({ description: 'Whether the caller already owns this asset.' }),
    model: t.Boolean({ description: 'Whether this asset is a model.' }),
    name: t.String(),
    preview_url: t.String({ description: 'Signed URL for previewing the asset.' }),
    public: t.Boolean({ description: 'Whether this is a public (platform-provided) asset.' }),
    storage_url: t.String(),
  },
  { description: 'Lightweight asset reference used in workflow publishing payloads.' },
)

export const AssetTagHistogramResponseSchema = t.Object(
  {
    tag_counts: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
      example: { checkpoint: 32, lora: 193, vae: 6 },
      description: 'Map of tag names to their occurrence counts on matching assets',
    }),
  },
  { description: 'Histogram of tag counts used for refining asset search results.' },
)

export const AssetUpdatedSchema = t.Object(
  {
    display_name: t.Optional(
      t.Union([
        t.String({
          description: 'Display name of the asset. Mirrors name for backwards compatibility.',
        }),
        t.Null(),
      ]),
    ),
    hash: t.Optional(
      t.String({
        pattern: '^blake3:[a-f0-9]{64}$',
        description: 'Blake3 hash of the asset content.',
      }),
    ),
    id: t.String({ format: 'uuid', description: 'Asset ID' }),
    job_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'ID of the job that created this asset, if available',
        }),
        t.Null(),
      ]),
    ),
    loader_path: t.Optional(
      t.Union([
        t.String({
          description:
            'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
        }),
        t.Null(),
      ]),
    ),
    mime_type: t.Optional(t.String({ description: 'Updated MIME type of the asset' })),
    name: t.Optional(t.String({ description: 'Updated name of the asset' })),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags associated with the asset' })),
    updated_at: t.Date({ description: 'Timestamp of the update' }),
    user_metadata: t.Optional(t.Object({}, { description: 'Updated custom metadata' })),
  },
  { description: 'Response returned when an existing asset is successfully updated.' },
)

export const ChurnkeyAuthResponseSchema = t.Object(
  {
    auth_hash: t.String({
      description: 'Hex-encoded HMAC-SHA256(customer_id, CHURNKEY_HMAC_SECRET)',
    }),
    customer_id: t.String({ description: 'Stripe customer ID for the workspace' }),
    mode: t.UnionEnum(['live', 'test', 'sandbox'], {
      description: 'Churnkey environment matching the configured app',
      default: undefined,
    }),
  },
  {
    description:
      "Credentials the Churnkey embed requires to launch the cancel flow.\n`auth_hash` is hex-encoded HMAC-SHA256 of `customer_id` signed with the\nserver's CHURNKEY_HMAC_SECRET; it is bound to that single customer ID\nand must not be reused for other customers.\n",
  },
)

export const CreateWorkflowRequestSchema = t.Object(
  {
    default_view: t.Optional(
      t.UnionEnum(['workflow', 'app'], { description: 'Default view mode', default: undefined }),
    ),
    description: t.Optional(t.String({ description: 'Description of the workflow' })),
    forked_from_workflow_id: t.Optional(
      t.String({ description: 'ID of the source workflow if forked' }),
    ),
    forked_from_workflow_version_id: t.Optional(
      t.String({ description: 'ID of the source workflow version if forked' }),
    ),
    name: t.Optional(t.String({ description: 'Display name for the workflow' })),
    workflow_json: t.Object({}, { description: 'The ComfyUI workflow JSON' }),
  },
  { description: 'Request body for creating a new saved workflow.' },
)

export const CreateWorkflowVersionRequestSchema = t.Object(
  {
    base_version: t.Integer({
      maximum: 9007199254740991,
      description: 'The version number this change is based on (for optimistic concurrency)',
    }),
    workflow_json: t.Object({}, { description: 'The updated ComfyUI workflow JSON' }),
  },
  { description: 'Request body for creating a new version of a saved workflow.' },
)

export const DeployToCloudErrorSchema = t.Object(
  {
    error: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    message: t.Optional(
      t.String({
        description: 'Human-readable detail, present for invalid_body and builder_rejected.',
      }),
    ),
  },
  {
    description:
      "Error body of local ComfyUI's /api/deploy/* routes. Branch on `error`, never on `message`.",
  },
)

export const ErrorResponseSchema = t.Object(
  {
    code: t.String(),
    details: t.Optional(
      t.Object(
        {},
        {
          description:
            'Optional open object carrying structured, machine-readable context about the error (e.g. offending field names, validation specifics). Absent for most errors; consumers must not assume any particular shape.',
        },
      ),
    ),
    message: t.String(),
  },
  {
    description: 'Standard error response with a machine-readable code and human-readable message.',
  },
)

export const ExecutionErrorSchema = t.Object(
  {
    current_inputs: t.Object(
      {},
      { description: 'Input values at time of failure (empty object if not available)' },
    ),
    current_outputs: t.Object(
      {},
      { description: 'Output values at time of failure (empty object if not available)' },
    ),
    exception_message: t.String({ description: 'Human-readable error message' }),
    exception_type: t.String({ description: 'Python exception type (e.g., "RuntimeError")' }),
    node_id: t.String({ description: 'ID of the node that failed' }),
    node_type: t.String({ description: 'Type name of the node (e.g., "KSampler")' }),
    traceback: t.Array(t.String(), {
      description: 'Array of traceback lines (empty array if not available)',
    }),
  },
  { description: 'Detailed execution error information from ComfyUI' },
)

export const FeedbackRequestSchema = t.Object(
  {
    content: t.Optional(t.String({ description: 'The feedback content or message' })),
    metadata: t.Optional(t.Object({}, { description: 'Additional metadata about the feedback' })),
    rating: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 5,
        description: "User's rating of ComfyUI Cloud experience (1-5 stars)",
      }),
    ),
    type: t.UnionEnum(['missing_nodes', 'general', 'missing_models'], {
      description: 'Type of feedback being submitted',
      default: undefined,
    }),
  },
  { description: 'Request to submit user feedback' },
)

export const FeedbackResponseSchema = t.Object(
  {},
  { description: 'Response after submitting feedback' },
)

export const ForkWorkflowRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name for the forked workflow' })),
    source_version: t.Integer({
      maximum: 9007199254740991,
      description: 'Version number to fork from',
    }),
  },
  { description: "Request body for forking an existing workflow into the user's account." },
)

export const GetUserDataResponseFullFileSchema = t.Object(
  {
    modified: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'UNIX timestamp of the last modification in milliseconds.',
      }),
    ),
    path: t.Optional(
      t.String({ description: 'File name or path relative to the user directory.' }),
    ),
    size: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'File size in bytes.' })),
  },
  { description: 'Individual file entry within a full user data response.' },
)

export const GetUserDataResponseFullSchema = t.Array(GetUserDataResponseFullFileSchema, {
  description:
    'List of user data file entries (each with path, size, and modification time) returned when full_info=true.',
})

export const GlobalSubgraphDataSchema = t.Object(
  {
    data: t.String({ description: 'The full subgraph JSON data as a string' }),
    info: t.Object(
      { node_pack: t.String({ description: 'The node pack/module that provides this subgraph' }) },
      { description: 'Additional information about the subgraph' },
    ),
    name: t.String({ description: 'Display name of the subgraph blueprint' }),
    source: t.String({
      description:
        'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
    }),
  },
  { description: 'Full data for a global subgraph blueprint' },
)

export const GlobalSubgraphInfoSchema = t.Object(
  {
    data: t.Optional(
      t.String({ description: 'The full subgraph JSON data (may be empty in list view)' }),
    ),
    info: t.Object(
      { node_pack: t.String({ description: 'The node pack/module that provides this subgraph' }) },
      { description: 'Additional information about the subgraph' },
    ),
    name: t.String({ description: 'Display name of the subgraph blueprint' }),
    source: t.String({
      description:
        'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
    }),
  },
  { description: 'Metadata for a global subgraph blueprint (without full data)' },
)

export const HistoryDetailEntrySchema = t.Object(
  {
    meta: t.Optional(t.Object({}, { description: 'Metadata about the execution and nodes' })),
    outputs: t.Optional(
      t.Object({}, { description: 'Output data from execution (generated images, files, etc.)' }),
    ),
    prompt: t.Optional(
      t.Object(
        {
          extra_data: t.Optional(t.Object({}, { description: 'Additional execution data' })),
          outputs_to_execute: t.Optional(
            t.Array(t.String(), { description: 'Output nodes to execute' }),
          ),
          priority: t.Optional(t.Number({ format: 'double', description: 'Execution priority' })),
          prompt: t.Optional(t.Object({}, { description: 'The workflow nodes' })),
          prompt_id: t.Optional(t.String({ description: 'The prompt ID' })),
        },
        { description: 'Full prompt execution data' },
      ),
    ),
    status: t.Optional(t.Object({}, { description: 'Execution status and timeline information' })),
  },
  { description: 'History entry with full prompt data' },
)

export const HistoryDetailResponseSchema = t.Record(t.String(), HistoryDetailEntrySchema, {
  description:
    'Detailed execution history response for a specific prompt.\nReturns a dictionary with prompt_id as key and full history data as value.\n',
})

export const HistoryEntrySchema = t.Object(
  {
    create_time: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Job creation timestamp (Unix timestamp in milliseconds)',
      }),
    ),
    meta: t.Optional(t.Object({}, { description: 'Metadata about the execution and nodes' })),
    outputs: t.Optional(
      t.Object({}, { description: 'Output data from execution (generated images, files, etc.)' }),
    ),
    prompt: t.Optional(
      t.Object(
        {
          extra_data: t.Optional(
            t.Object(
              {},
              { description: 'Additional execution data (workflow removed from extra_pnginfo)' },
            ),
          ),
          priority: t.Optional(t.Number({ format: 'double', description: 'Execution priority' })),
          prompt_id: t.Optional(t.String({ description: 'The prompt ID' })),
        },
        { description: 'Filtered prompt execution data (lightweight format)' },
      ),
    ),
    prompt_id: t.String({ description: 'Unique identifier for this prompt execution' }),
    status: t.Optional(t.Object({}, { description: 'Execution status and timeline information' })),
    workflow_id: t.Optional(
      t.String({ description: 'UUID identifying the workflow graph definition' }),
    ),
  },
  { description: 'History entry with prompt_id and execution data' },
)

export const HistoryManageRequestSchema = t.Object(
  {
    clear: t.Optional(
      t.Boolean({ description: 'If true, clear all history for the authenticated user' }),
    ),
    delete: t.Optional(
      t.Array(t.String(), { description: 'Array of job IDs to delete from history' }),
    ),
  },
  { additionalProperties: false, description: 'Request to manage history operations' },
)

export const HistoryResponseSchema = t.Object(
  {
    history: t.Array(HistoryEntrySchema, {
      description: 'Array of history entries ordered by creation time (newest first)',
    }),
  },
  {
    description:
      'Execution history response with history array.\nReturns an object with a "history" key containing an array of history entries.\nEach entry includes prompt_id as a property along with execution data.\n',
  },
)

export const JobOutputAssetSchema = t.Object(
  {
    created_at: t.Date({ description: 'Timestamp when the asset was created' }),
    hash: t.Optional(
      t.String({
        pattern: '^blake3:[a-f0-9]{64}$',
        description: 'Blake3 hash of the asset content.',
      }),
    ),
    id: t.String({ format: 'uuid', description: 'Unique identifier for the asset' }),
    mime_type: t.Optional(t.String({ description: 'MIME type of the asset' })),
    name: t.String({ description: 'Name of the asset file' }),
    node_id: t.Optional(
      t.Union([
        t.String({ description: 'ID of the workflow node that produced this asset, if known' }),
        t.Null(),
      ]),
    ),
    output_index: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: "Zero-based index of this asset within the node's output slot, if known",
        }),
        t.Null(),
      ]),
    ),
    output_key: t.Optional(
      t.Union([
        t.String({
          description: 'Output slot key under the producing node (e.g. "images"), if known',
        }),
        t.Null(),
      ]),
    ),
    preview_url: t.Optional(
      t.String({
        format: 'uri-reference',
        description: 'Relative URL for asset preview/thumbnail',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Size of the asset in bytes',
      }),
    ),
  },
  {
    description:
      "An asset produced by a job, enriched with the per-output node context\n(`node_id`, `output_key`, `output_index`) correlated from the job's\nexecution outputs by content hash. The node-context fields are null\nwhen the asset cannot be matched to an output entry.\n",
  },
)

export const PaginationInfoSchema = t.Object(
  {
    has_more: t.Boolean({ description: 'Whether more items are available beyond this page' }),
    limit: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Items per page' }),
    next_cursor: t.Optional(
      t.String({
        description:
          'Opaque cursor for the next page. Pass this value as the `after`\nquery parameter on the next request. Empty or absent when there\nare no more results.\n',
      }),
    ),
    offset: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Current offset (0-based). Deprecated: use cursor-based pagination.',
      deprecated: true,
    }),
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total number of items matching filters (may be 0 when using cursor pagination)',
    }),
  },
  {
    description:
      'Pagination metadata included in list responses. Supports both legacy\noffset/limit pagination and cursor-based pagination. When cursor-based\npagination is used, `next_cursor` is the primary pagination token and\n`offset`/`total` may be zero.\n',
  },
)

export const JobAssetsResponseSchema = t.Object(
  {
    assets: t.Array(JobOutputAssetSchema, {
      description:
        "The job's output assets for the requested page (empty when the job produced none)",
    }),
    job_id: t.String({ format: 'uuid', description: 'ID of the job these assets belong to' }),
    pagination: PaginationInfoSchema,
  },
  { description: 'Paginated list of the assets produced by a single job.' },
)

export const JobCancelResponseSchema = t.Object(
  {
    cancelled: t.Boolean({
      description:
        'True when a cancel event was successfully dispatched by this call.\nFalse when the job was already in a terminal or cancelling state,\nin which case the call is a no-op (still 200 — idempotent).\n',
    }),
  },
  {
    description:
      'Response for POST /api/jobs/{job_id}/cancel. Returned on both fresh cancels and idempotent no-ops.',
  },
)

export const JobDetailResponseSchema = t.Object(
  {
    create_time: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Job creation timestamp (Unix timestamp in milliseconds)',
    }),
    execution_end_time: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
      }),
    ),
    execution_error: t.Optional(ExecutionErrorSchema),
    execution_meta: t.Optional(
      t.Object({}, { description: 'Node-level execution metadata (only for terminal states)' }),
    ),
    execution_start_time: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Workflow execution start timestamp (Unix milliseconds, only present once execution has started)',
      }),
    ),
    execution_status: t.Optional(
      t.Object(
        {},
        { description: 'ComfyUI execution status and timeline (only for terminal states)' },
      ),
    ),
    id: t.String({ format: 'uuid', description: 'Unique job identifier' }),
    outputs: t.Optional(
      t.Object({}, { description: 'Full outputs object from ComfyUI (only for terminal states)' }),
    ),
    outputs_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of output files (omitted for non-terminal states)',
      }),
    ),
    preview_output: t.Optional(
      t.Object({}, { description: 'Primary preview output (only for terminal states)' }),
    ),
    previewable_outputs_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
      }),
    ),
    status: t.UnionEnum(['pending', 'in_progress', 'completed', 'failed', 'cancelled'], {
      description: 'User-friendly job status',
      default: undefined,
    }),
    update_time: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Last update timestamp (Unix timestamp in milliseconds)',
    }),
    user_id: t.Optional(
      t.String({
        description:
          "ID of the user that owns this job (see the `workspace_id`\ndescription above for why this is always the caller's own id\non a successful response).\n",
      }),
    ),
    workflow: t.Optional(
      t.Object(
        {},
        {
          description:
            'Full ComfyUI workflow (10-100KB, omitted if not available).\n\nSensitive credentials are redacted before the response is returned:\n`extra_data.api_key_comfy_org`, when present, is replaced with the\nliteral string `"[REDACTED]"`. The field is preserved (not removed)\nso existence checks still pass, but the value is not usable.\n',
        },
      ),
    ),
    workflow_id: t.Optional(
      t.String({ description: 'UUID identifying the workflow graph definition' }),
    ),
    workflow_version_id: t.Optional(
      t.String({
        description:
          "UUID of the cloud workflow version this job is pinned to, if the\nsubmission carried one (see PromptRequest's workflow_version_id).\nAbsent for jobs submitted without that association, including\nevery job submitted through the public API v2 today.\n",
      }),
    ),
    workspace_id: t.Optional(
      t.String({
        description:
          "ID of the workspace that owns this job. A successful (200)\nresponse from this operation is only ever returned for the\ncaller's own job (see this operation's ownership-scoped\nquery), so this is always the caller's own workspace —\nconsumers that also need to correlate this job to its\nlive-progress broadcast channel (workspace+user scoped; see\nthe internal common/gateways/broadcast package) can use this\nvalue directly rather than resolving their own identity a\nsecond way.\n",
      }),
    ),
  },
  { description: 'Full job details including workflow and outputs' },
)

export const JobEntrySchema = t.Object(
  {
    create_time: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Job creation timestamp (Unix timestamp in milliseconds)',
    }),
    execution_end_time: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
      }),
    ),
    execution_error: t.Optional(ExecutionErrorSchema),
    execution_start_time: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Workflow execution start timestamp (Unix milliseconds, only present for terminal states)',
      }),
    ),
    id: t.String({ format: 'uuid', description: 'Unique job identifier' }),
    outputs_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of output files (omitted for non-terminal states)',
      }),
    ),
    preview_output: t.Optional(
      t.Object({}, { description: 'Primary preview output (only present for terminal states)' }),
    ),
    previewable_outputs_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
      }),
    ),
    status: t.UnionEnum(['pending', 'in_progress', 'completed', 'failed', 'cancelled'], {
      description: 'User-friendly job status',
      default: undefined,
    }),
    workflow_id: t.Optional(
      t.String({ description: 'UUID identifying the workflow graph definition' }),
    ),
  },
  { description: 'Lightweight job data for list views (workflow and full outputs excluded)' },
)

export const JobStatusResponseSchema = t.Object(
  {
    assigned_inference: t.Optional(
      t.Union([
        t.String({ description: 'The inference instance assigned to this job (if any)' }),
        t.Null(),
      ]),
    ),
    created_at: t.Date({ description: 'When the job was created' }),
    error_message: t.Optional(
      t.Union([t.String({ description: 'Error message if the job failed' }), t.Null()]),
    ),
    id: t.String({ format: 'uuid', description: 'The job ID' }),
    last_state_update: t.Optional(t.Date({ description: 'When the job status was last changed' })),
    status: t.UnionEnum(
      ['waiting_to_dispatch', 'pending', 'in_progress', 'completed', 'error', 'cancelled'],
      { description: 'Current job status', default: undefined },
    ),
    updated_at: t.Date({ description: 'When the job was last updated' }),
  },
  { description: 'Job status information' },
)

export const JobsCancelRequestSchema = t.Object(
  {
    job_ids: t.Array(t.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 100,
      description: 'Job identifiers (UUIDs) to cancel.',
    }),
  },
  { additionalProperties: false, description: 'Request to cancel multiple jobs by ID.' },
)

export const JobsCancelResponseSchema = t.Object(
  {
    cancelled: t.Array(t.String(), {
      description:
        'Job IDs for which a cancel event was successfully dispatched by this\ncall. Jobs already in a terminal or cancelling state are idempotently\nskipped and will not appear here.\n',
    }),
  },
  { description: 'Response for POST /api/jobs/cancel.' },
)

export const JobsListResponseSchema = t.Object(
  {
    jobs: t.Array(JobEntrySchema, { description: 'Array of jobs ordered by specified sort field' }),
    pagination: PaginationInfoSchema,
  },
  { description: 'Paginated list of jobs for the authenticated user.' },
)

export const ListAssetsResponseSchema = t.Object(
  {
    assets: t.Array(AssetSchema, { description: 'List of assets matching the query' }),
    has_more: t.Boolean({ description: 'Whether more assets are available beyond this page' }),
    next_cursor: t.Optional(
      t.String({
        description:
          'Opaque cursor to pass as the `after` query parameter to fetch the\nnext page. Omitted from the response when there are no more results.\n',
      }),
    ),
    total: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of assets matching the filters',
    }),
  },
  { description: 'Paginated list of assets belonging to the authenticated user.' },
)

export const TagInfoSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'Number of assets using this tag' }),
    name: t.String({ description: 'Tag name' }),
  },
  { description: 'Metadata for a single tag that can be applied to assets.' },
)

export const ListTagsResponseSchema = t.Object(
  {
    has_more: t.Boolean({ description: 'Whether more tags are available' }),
    tags: t.Array(TagInfoSchema, { description: 'List of tags' }),
    total: t.Integer({ maximum: 9007199254740991, description: 'Total number of tags' }),
  },
  { description: 'Paginated list of available asset tags.' },
)

export const ModelFileSchema = t.Object(
  {
    name: t.String({ example: 'model.safetensors', description: 'The filename of the model' }),
    pathIndex: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Index of the path where this model is located',
    }),
    size: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 1048576,
      description: 'File size in bytes',
    }),
  },
  { description: 'Represents a model file with metadata' },
)

export const ModelFolderSchema = t.Object(
  {
    folders: t.Array(t.String(), {
      example: ['checkpoints'],
      description: 'List of paths where models of this type are stored',
    }),
    name: t.String({ example: 'checkpoints', description: 'The name of the model folder' }),
  },
  { description: 'Represents a folder containing models' },
)

export const NodeInfoSchema = t.Object(
  {
    api_node: t.Optional(t.Boolean({ description: 'Whether this is an API node' })),
    category: t.Optional(t.String({ description: 'Category of the node' })),
    deprecated: t.Optional(t.Boolean({ description: 'Whether the node is deprecated' })),
    description: t.Optional(t.String({ description: 'Description of the node' })),
    display_name: t.Optional(t.String({ description: 'Display name of the node' })),
    experimental: t.Optional(t.Boolean({ description: 'Whether the node is experimental' })),
    input: t.Optional(t.Object({}, { description: 'Input specifications for the node' })),
    input_order: t.Optional(
      t.Record(t.String(), t.Array(t.String()), { description: 'Order of inputs for display' }),
    ),
    name: t.Optional(t.String({ description: 'Internal name of the node' })),
    output: t.Optional(t.Array(t.String(), { description: 'Output types of the node' })),
    output_is_list: t.Optional(
      t.Array(t.Boolean(), { description: 'Whether each output is a list' }),
    ),
    output_name: t.Optional(t.Array(t.String(), { description: 'Names of the outputs' })),
    output_node: t.Optional(t.Boolean({ description: 'Whether this is an output node' })),
    output_tooltips: t.Optional(t.Array(t.String(), { description: 'Tooltips for outputs' })),
    python_module: t.Optional(t.String({ description: 'Python module implementing the node' })),
  },
  { description: 'Metadata describing a single ComfyUI node type and its inputs/outputs.' },
)

export const PromptErrorResponseSchema = t.Object(
  {},
  { description: 'Error response for ComfyUI prompt execution.' },
)

export const PromptInfoSchema = t.Object(
  {
    exec_info: t.Optional(
      t.Object({
        queue_remaining: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of items remaining in the queue',
          }),
        ),
      }),
    ),
  },
  { description: 'Metadata about the currently running and queued prompts.' },
)

export const PromptRequestSchema = t.Object(
  {
    extra_data: t.Optional(
      t.Object({}, { description: 'Extra data to be associated with the prompt' }),
    ),
    front: t.Optional(
      t.Boolean({ description: 'If true, adds the prompt to the front of the queue' }),
    ),
    number: t.Optional(
      t.Number({
        description: 'Priority number for the queue (lower numbers have higher priority)',
      }),
    ),
    partial_execution_targets: t.Optional(
      t.Array(t.String(), { description: 'List of node names to execute' }),
    ),
    prompt: t.Object({}, { description: 'The workflow graph to execute' }),
    workflow_id: t.Optional(
      t.String({
        description: 'UUID identifying the cloud workflow entity to associate with this job',
      }),
    ),
    workflow_metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Key/values echoed on the json websocket messages of this prompt that carry a `prompt_id`, so a client can tell which of its open workflows a message belongs to. Messages without a `prompt_id`, such as `status`, do not carry it, because a single socket serves every open workflow and such a message has no one owner. The server does not interpret the contents. Limited to 256 bytes serialised; a larger or non-object value is ignored. When this field is omitted, the server falls back to `{workflow_id: extra_data.extra_pnginfo.workflow.id}` if the submitted workflow carries an id, so a client that sends only the workflow gets the same messages. Note the `workflow_id` key a client typically sends here is the graph id from `extra_pnginfo.workflow.id`, which is not the same thing as the `workflow_id` field above.',
      }),
    ),
    workflow_version_id: t.Optional(
      t.String({ description: 'UUID identifying the workflow version to associate with this job' }),
    ),
  },
  { description: 'Request body for submitting a ComfyUI workflow prompt for execution.' },
)

export const PromptResponseSchema = t.Object(
  {
    node_errors: t.Optional(t.Object({}, { description: 'Any errors in the nodes of the prompt' })),
    number: t.Optional(t.Number({ description: 'Priority number in the queue' })),
    prompt_id: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the prompt execution' }),
    ),
  },
  { description: 'Response returned after successfully queuing a workflow prompt.' },
)

export const PublishWorkflowAssetsRequestSchema = t.Object(
  {
    asset_ids: t.Array(t.String(), {
      description: 'IDs of assets (inputs and models) to snapshot.',
    }),
  },
  { description: 'Request body for publishing workflow assets to the Hub.' },
)

export const PublishedWorkflowDetailSchema = t.Object(
  {
    assets: t.Array(AssetInfoSchema, {
      description: 'Published assets with their library status for the caller.',
    }),
    listed: t.Boolean(),
    name: t.String({ description: 'Human-readable workflow name.' }),
    publish_time: t.Optional(t.Union([t.Date(), t.Null()])),
    share_id: t.String(),
    workflow_id: t.String(),
    workflow_json: t.Object({}, { description: 'The workflow JSON content at publish time.' }),
  },
  { description: 'Full detail of a publicly published workflow on the Hub.' },
)

export const QueueInfoSchema = t.Object(
  {
    queue_pending: t.Optional(
      t.Array(
        t.Array(t.Unknown(), {
          minItems: 5,
          maxItems: 5,
          description:
            'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
        }),
        { description: 'Array of pending job items (ordered by creation time, oldest first)' },
      ),
    ),
    queue_running: t.Optional(
      t.Array(
        t.Array(t.Unknown(), {
          minItems: 5,
          maxItems: 5,
          description:
            'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
        }),
        { description: 'Array of currently running job items' },
      ),
    ),
  },
  { description: 'Queue information with pending and running jobs' },
)

export const QueueManageRequestSchema = t.Object(
  {
    clear: t.Optional(t.Boolean({ description: 'If true, clear all pending jobs from the queue' })),
    delete: t.Optional(
      t.Array(t.String(), {
        description: 'Array of job IDs to cancel; pending and running jobs transition to cancelled',
      }),
    ),
  },
  { additionalProperties: false, description: 'Request to manage queue operations' },
)

export const QueueManageResponseSchema = t.Object(
  {
    cleared: t.Optional(t.Boolean({ description: 'Whether the queue was cleared' })),
    deleted: t.Optional(
      t.Array(t.String(), { description: 'Array of job IDs that were successfully cancelled' }),
    ),
  },
  { description: 'Response after a queue management action (delete or clear).' },
)

export const SystemStatsResponseSchema = t.Object(
  {
    devices: t.Array(
      t.Object({
        name: t.String({ description: 'Device name' }),
        type: t.String({ description: 'Device type' }),
        vram_free: t.Optional(t.Number({ description: 'Free VRAM in bytes' })),
        vram_total: t.Optional(t.Number({ description: 'Total VRAM in bytes' })),
      }),
    ),
    system: t.Object({
      argv: t.Array(t.String(), { description: 'Command line arguments' }),
      cloud_version: t.Optional(
        t.String({ description: 'Cloud ingest service version (commit hash)' }),
      ),
      comfyui_frontend_version: t.Optional(
        t.String({ description: 'ComfyUI frontend version (commit hash or tag)' }),
      ),
      comfyui_version: t.String({ description: 'ComfyUI version' }),
      deploy_environment: t.Optional(
        t.String({
          description:
            'How this ComfyUI instance is deployed (e.g. cloud, local-git, local-portable, local-desktop)',
        }),
      ),
      embedded_python: t.Boolean({ description: 'Whether using embedded Python' }),
      os: t.String({ description: 'Operating system' }),
      python_version: t.String({ description: 'Python version' }),
      pytorch_version: t.String({ description: 'PyTorch version' }),
      ram_free: t.Number({ description: 'Free RAM in bytes' }),
      ram_total: t.Number({ description: 'Total RAM in bytes' }),
      workflow_templates_version: t.Optional(
        t.String({ description: 'Workflow templates version' }),
      ),
    }),
  },
  { description: 'System statistics response' },
)

export const TagsModificationResponseSchema = t.Object(
  {
    added: t.Optional(
      t.Array(t.String(), { description: 'Tags that were successfully added (for add operation)' }),
    ),
    already_present: t.Optional(
      t.Array(t.String(), { description: 'Tags that were already present (for add operation)' }),
    ),
    not_present: t.Optional(
      t.Array(t.String(), { description: 'Tags that were not present (for remove operation)' }),
    ),
    removed: t.Optional(
      t.Array(t.String(), {
        description: 'Tags that were successfully removed (for remove operation)',
      }),
    ),
    total_tags: t.Array(t.String(), { description: 'All tags on the asset after the operation' }),
  },
  { description: 'Response after adding, updating, or removing tags on an asset.' },
)

export const TaskEntrySchema = t.Object(
  {
    completed_at: t.Optional(
      t.Date({ description: 'When task completed or failed (null if not finished)' }),
    ),
    create_time: t.Date({ description: 'Task creation timestamp' }),
    id: t.String({ format: 'uuid', description: 'Unique task identifier' }),
    started_at: t.Optional(
      t.Date({ description: 'When task execution started (null if not started)' }),
    ),
    status: t.UnionEnum(['created', 'running', 'completed', 'failed'], {
      description: 'Current task status',
      default: undefined,
    }),
    task_name: t.String({ description: 'Task type name (e.g., model_upload)' }),
  },
  { description: 'Task data for list views' },
)

export const TaskResponseSchema = t.Object(
  {
    completed_at: t.Optional(
      t.Date({ description: 'When task completed or failed (null if not finished)' }),
    ),
    create_time: t.Date({ description: 'Task creation timestamp' }),
    error_message: t.Optional(
      t.String({ description: 'Error message on failure (null if not failed)' }),
    ),
    id: t.String({ format: 'uuid', description: 'Unique task identifier' }),
    idempotency_key: t.String({ description: 'Caller-provided key for idempotent task creation' }),
    payload: t.Object({}, { description: 'Task input data' }),
    result: t.Optional(t.Object({}, { description: 'Task output data (null if not completed)' })),
    started_at: t.Optional(
      t.Date({ description: 'When task execution started (null if not started)' }),
    ),
    status: t.UnionEnum(['created', 'running', 'completed', 'failed'], {
      description: 'Current task status',
      default: undefined,
    }),
    task_name: t.String({ description: 'Task type name (e.g., model_upload)' }),
    update_time: t.Date({ description: 'Task last update timestamp' }),
  },
  { description: 'Full task details including payload and result' },
)

export const TasksListResponseSchema = t.Object(
  {
    pagination: PaginationInfoSchema,
    tasks: t.Array(TaskEntrySchema, { description: 'Array of tasks ordered by create_time' }),
  },
  { description: 'Paginated list of background tasks for the authenticated user.' },
)

export const UpdateWorkflowRequestSchema = t.Object(
  {
    default_view: t.Optional(
      t.UnionEnum(['workflow', 'app'], {
        description: 'New default view mode',
        default: undefined,
      }),
    ),
    description: t.Optional(t.String({ description: 'New description' })),
    name: t.Optional(t.String({ description: 'New display name' })),
  },
  { description: 'Request body for updating an existing saved workflow.' },
)

export const UserDataResponseFullSchema = t.Object(
  {
    modified: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'UNIX timestamp of the last modification in milliseconds.',
      }),
    ),
    path: t.Optional(t.String()),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'User data listing entry with file metadata (path, size, modification time).' },
)

export const UserResponseSchema = t.Object(
  {
    id: t.String({ description: 'Firebase UID of the authenticated user' }),
    status: t.String({ description: 'User status (always "active" for authenticated users)' }),
  },
  { description: 'User information response' },
)

export const WorkflowForkedFromSchema = t.Object(
  { workflow_id: t.Optional(t.String()), workflow_version_id: t.Optional(t.String()) },
  { description: 'Reference to the parent workflow from which this workflow was forked.' },
)

export const WorkflowResponseSchema = t.Object(
  {
    created_at: t.Date(),
    created_by: t.String(),
    default_view: t.Optional(t.UnionEnum(['workflow', 'app'], { default: undefined })),
    description: t.Optional(t.String()),
    forked_from: t.Optional(WorkflowForkedFromSchema),
    id: t.String(),
    latest_version: t.Integer({ maximum: 9007199254740991 }),
    name: t.Optional(t.String()),
    updated_at: t.Date(),
  },
  { description: 'Full workflow entity including metadata and version history.' },
)

export const WorkflowListResponseSchema = t.Object(
  { data: t.Array(WorkflowResponseSchema), pagination: PaginationInfoSchema },
  { description: 'Paginated list of saved workflows.' },
)

export const WorkflowPublishInfoSchema = t.Object(
  {
    assets: t.Array(AssetInfoSchema, { description: 'Published assets (inputs and models).' }),
    listed: t.Boolean(),
    publish_time: t.Optional(t.Union([t.Date(), t.Null()])),
    share_id: t.String(),
    workflow_id: t.String(),
  },
  { description: 'Publishing metadata for a workflow shared to the Hub.' },
)

export const WorkflowVersionContentResponseSchema = t.Object(
  {
    created_at: t.Date(),
    created_by: t.String(),
    dependency_asset_ids: t.Optional(t.Array(t.String())),
    id: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
    workflow_json: t.Object({}),
  },
  { description: 'Full workflow version including the serialized workflow JSON.' },
)

export const WorkflowVersionResponseSchema = t.Object(
  {
    created_at: t.Date(),
    created_by: t.String(),
    id: t.String(),
    latest_version: t.Integer({ maximum: 9007199254740991 }),
    version: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Metadata for a single workflow version.' },
)
