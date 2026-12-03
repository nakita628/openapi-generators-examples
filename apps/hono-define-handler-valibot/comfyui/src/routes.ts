import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssetSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the asset was created'),
    ),
    display_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Display name of the asset. Mirrors name for backwards compatibility.'),
      ),
    ),
    hash: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^blake3:[a-f0-9]{64}$/)),
        v.description('Blake3 hash of the asset content.'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the asset'),
    ),
    is_immutable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether this asset is immutable (cannot be modified or deleted)'),
      ),
    ),
    job_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('ID of the job that created this asset, if available'),
      ),
    ),
    last_access_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the asset was last accessed'),
      ),
    ),
    loader_path: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'System-managed metadata from download sources (HuggingFace, CivitAI, etc.) - read-only, not user-modifiable',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    mime_type: v.optional(v.pipe(v.string(), v.description('MIME type of the asset'))),
    name: v.pipe(v.string(), v.description('Name of the asset file')),
    preview_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('ID of the preview asset if available'),
      ),
    ),
    preview_url: v.optional(
      v.pipe(v.pipe(v.string(), v.url()), v.description('URL for asset preview/thumbnail')),
    ),
    short_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Durable, owner-gated short link to this asset's content (relative `/api/s/{id}` path). Stable across the underlying signed URL's expiry — resolving it re-mints a fresh signed URL on every request — so it is safe to persist or share into chat, unlike `preview_url`. Only the minting user can resolve it. Omitted when the short-link surface is disabled or the asset has no resolvable content hash.",
        ),
      ),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Size of the asset in bytes'),
      ),
    ),
    tags: v.optional(v.pipe(v.array(v.string()), v.description('Tags associated with the asset'))),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the asset was last updated'),
    ),
    user_metadata: v.optional(v.pipe(v.any(), v.description('Custom user metadata for the asset'))),
  }),
  v.description('Represents a user-owned asset (image, video, or other generated output).'),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetCreatedSchema = v.pipe(
  v.intersect([
    AssetSchema,
    v.object({
      created_new: v.pipe(
        v.boolean(),
        v.description('Whether this was a new asset creation (true) or returned existing (false)'),
      ),
    }),
  ]),
  v.description('Response returned when a new asset is successfully created.'),
)

export type AssetCreated = v.InferOutput<typeof AssetCreatedSchema>

export const AssetInfoSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Asset identifier.')),
    in_library: v.pipe(v.boolean(), v.description('Whether the caller already owns this asset.')),
    model: v.pipe(v.boolean(), v.description('Whether this asset is a model.')),
    name: v.string(),
    preview_url: v.pipe(v.string(), v.description('Signed URL for previewing the asset.')),
    public: v.pipe(
      v.boolean(),
      v.description('Whether this is a public (platform-provided) asset.'),
    ),
    storage_url: v.string(),
  }),
  v.description('Lightweight asset reference used in workflow publishing payloads.'),
)

export type AssetInfo = v.InferOutput<typeof AssetInfoSchema>

export const AssetTagHistogramResponseSchema = v.pipe(
  v.object({
    tag_counts: v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.integer())),
      v.description('Map of tag names to their occurrence counts on matching assets'),
      v.metadata({ examples: [{ checkpoint: 32, lora: 193, vae: 6 }] }),
    ),
  }),
  v.description('Histogram of tag counts used for refining asset search results.'),
)

export type AssetTagHistogramResponse = v.InferOutput<typeof AssetTagHistogramResponseSchema>

export const AssetUpdatedSchema = v.pipe(
  v.object({
    display_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Display name of the asset. Mirrors name for backwards compatibility.'),
      ),
    ),
    hash: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^blake3:[a-f0-9]{64}$/)),
        v.description('Blake3 hash of the asset content.'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Asset ID'),
    ),
    job_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('ID of the job that created this asset, if available'),
      ),
    ),
    loader_path: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The bare value a loader widget consumes for this asset. For models it is the path inside the category folder (e.g. "flux.safetensors" for "models/checkpoints/flux.safetensors"), which is what the model resolver matches. For input/output/temp it is the content hash, because those assets are fetched by hash rather than staged by name — that is the value LoadImage-style widgets must carry. Clients add the "[output]"/"[temp]" annotation from the asset\'s own type, so it is never included here. Null when no such value can be derived.',
        ),
      ),
    ),
    mime_type: v.optional(v.pipe(v.string(), v.description('Updated MIME type of the asset'))),
    name: v.optional(v.pipe(v.string(), v.description('Updated name of the asset'))),
    tags: v.optional(v.pipe(v.array(v.string()), v.description('Tags associated with the asset'))),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the update'),
    ),
    user_metadata: v.optional(v.pipe(v.any(), v.description('Updated custom metadata'))),
  }),
  v.description('Response returned when an existing asset is successfully updated.'),
)

export type AssetUpdated = v.InferOutput<typeof AssetUpdatedSchema>

export const ChurnkeyAuthResponseSchema = v.pipe(
  v.object({
    auth_hash: v.pipe(
      v.string(),
      v.description('Hex-encoded HMAC-SHA256(customer_id, CHURNKEY_HMAC_SECRET)'),
    ),
    customer_id: v.pipe(v.string(), v.description('Stripe customer ID for the workspace')),
    mode: v.pipe(
      v.picklist(['live', 'test', 'sandbox']),
      v.description('Churnkey environment matching the configured app'),
    ),
  }),
  v.description(
    "Credentials the Churnkey embed requires to launch the cancel flow.\n`auth_hash` is hex-encoded HMAC-SHA256 of `customer_id` signed with the\nserver's CHURNKEY_HMAC_SECRET; it is bound to that single customer ID\nand must not be reused for other customers.\n",
  ),
)

export type ChurnkeyAuthResponse = v.InferOutput<typeof ChurnkeyAuthResponseSchema>

export const CreateWorkflowRequestSchema = v.pipe(
  v.object({
    default_view: v.optional(
      v.pipe(v.picklist(['workflow', 'app']), v.description('Default view mode')),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description of the workflow'))),
    forked_from_workflow_id: v.optional(
      v.pipe(v.string(), v.description('ID of the source workflow if forked')),
    ),
    forked_from_workflow_version_id: v.optional(
      v.pipe(v.string(), v.description('ID of the source workflow version if forked')),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Display name for the workflow'))),
    workflow_json: v.pipe(v.any(), v.description('The ComfyUI workflow JSON')),
  }),
  v.description('Request body for creating a new saved workflow.'),
)

export type CreateWorkflowRequest = v.InferOutput<typeof CreateWorkflowRequestSchema>

export const CreateWorkflowVersionRequestSchema = v.pipe(
  v.object({
    base_version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The version number this change is based on (for optimistic concurrency)'),
    ),
    workflow_json: v.pipe(v.any(), v.description('The updated ComfyUI workflow JSON')),
  }),
  v.description('Request body for creating a new version of a saved workflow.'),
)

export type CreateWorkflowVersionRequest = v.InferOutput<typeof CreateWorkflowVersionRequestSchema>

export const DeployToCloudErrorSchema = v.pipe(
  v.object({
    error: v.picklist([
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
    message: v.optional(
      v.pipe(
        v.string(),
        v.description('Human-readable detail, present for invalid_body and builder_rejected.'),
      ),
    ),
  }),
  v.description(
    "Error body of local ComfyUI's /api/deploy/* routes. Branch on `error`, never on `message`.",
  ),
)

export type DeployToCloudError = v.InferOutput<typeof DeployToCloudErrorSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({
    code: v.string(),
    details: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Optional open object carrying structured, machine-readable context about the error (e.g. offending field names, validation specifics). Absent for most errors; consumers must not assume any particular shape.',
        ),
      ),
    ),
    message: v.string(),
  }),
  v.description('Standard error response with a machine-readable code and human-readable message.'),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ExecutionErrorSchema = v.pipe(
  v.object({
    current_inputs: v.pipe(
      v.any(),
      v.description('Input values at time of failure (empty object if not available)'),
    ),
    current_outputs: v.pipe(
      v.any(),
      v.description('Output values at time of failure (empty object if not available)'),
    ),
    exception_message: v.pipe(v.string(), v.description('Human-readable error message')),
    exception_type: v.pipe(
      v.string(),
      v.description('Python exception type (e.g., "RuntimeError")'),
    ),
    node_id: v.pipe(v.string(), v.description('ID of the node that failed')),
    node_type: v.pipe(v.string(), v.description('Type name of the node (e.g., "KSampler")')),
    traceback: v.pipe(
      v.array(v.string()),
      v.description('Array of traceback lines (empty array if not available)'),
    ),
  }),
  v.description('Detailed execution error information from ComfyUI'),
)

export type ExecutionError = v.InferOutput<typeof ExecutionErrorSchema>

export const FeedbackRequestSchema = v.pipe(
  v.object({
    content: v.optional(v.pipe(v.string(), v.description('The feedback content or message'))),
    metadata: v.optional(v.pipe(v.any(), v.description('Additional metadata about the feedback'))),
    rating: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
        v.description("User's rating of ComfyUI Cloud experience (1-5 stars)"),
      ),
    ),
    type: v.pipe(
      v.picklist(['missing_nodes', 'general', 'missing_models']),
      v.description('Type of feedback being submitted'),
    ),
  }),
  v.description('Request to submit user feedback'),
)

export type FeedbackRequest = v.InferOutput<typeof FeedbackRequestSchema>

export const FeedbackResponseSchema = v.pipe(
  v.object({}),
  v.description('Response after submitting feedback'),
)

export type FeedbackResponse = v.InferOutput<typeof FeedbackResponseSchema>

export const ForkWorkflowRequestSchema = v.pipe(
  v.object({
    name: v.optional(v.pipe(v.string(), v.description('Name for the forked workflow'))),
    source_version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Version number to fork from'),
    ),
  }),
  v.description("Request body for forking an existing workflow into the user's account."),
)

export type ForkWorkflowRequest = v.InferOutput<typeof ForkWorkflowRequestSchema>

export const GetUserDataResponseFullFileSchema = v.pipe(
  v.partial(
    v.object({
      modified: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('UNIX timestamp of the last modification in milliseconds.'),
      ),
      path: v.pipe(v.string(), v.description('File name or path relative to the user directory.')),
      size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes.')),
    }),
  ),
  v.description('Individual file entry within a full user data response.'),
)

export type GetUserDataResponseFullFile = v.InferOutput<typeof GetUserDataResponseFullFileSchema>

export const GetUserDataResponseFullSchema = v.pipe(
  v.array(GetUserDataResponseFullFileSchema),
  v.description(
    'List of user data file entries (each with path, size, and modification time) returned when full_info=true.',
  ),
)

export type GetUserDataResponseFull = v.InferOutput<typeof GetUserDataResponseFullSchema>

export const GlobalSubgraphDataSchema = v.pipe(
  v.object({
    data: v.pipe(v.string(), v.description('The full subgraph JSON data as a string')),
    info: v.pipe(
      v.object({
        node_pack: v.pipe(
          v.string(),
          v.description('The node pack/module that provides this subgraph'),
        ),
      }),
      v.description('Additional information about the subgraph'),
    ),
    name: v.pipe(v.string(), v.description('Display name of the subgraph blueprint')),
    source: v.pipe(
      v.string(),
      v.description(
        'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
      ),
    ),
  }),
  v.description('Full data for a global subgraph blueprint'),
)

export type GlobalSubgraphData = v.InferOutput<typeof GlobalSubgraphDataSchema>

export const GlobalSubgraphInfoSchema = v.pipe(
  v.object({
    data: v.optional(
      v.pipe(v.string(), v.description('The full subgraph JSON data (may be empty in list view)')),
    ),
    info: v.pipe(
      v.object({
        node_pack: v.pipe(
          v.string(),
          v.description('The node pack/module that provides this subgraph'),
        ),
      }),
      v.description('Additional information about the subgraph'),
    ),
    name: v.pipe(v.string(), v.description('Display name of the subgraph blueprint')),
    source: v.pipe(
      v.string(),
      v.description(
        'Source type of the subgraph - "templates" for workflow templates or "custom_node" for custom node subgraphs',
      ),
    ),
  }),
  v.description('Metadata for a global subgraph blueprint (without full data)'),
)

export type GlobalSubgraphInfo = v.InferOutput<typeof GlobalSubgraphInfoSchema>

export const HistoryDetailEntrySchema = v.pipe(
  v.partial(
    v.object({
      meta: v.pipe(v.any(), v.description('Metadata about the execution and nodes')),
      outputs: v.pipe(
        v.any(),
        v.description('Output data from execution (generated images, files, etc.)'),
      ),
      prompt: v.pipe(
        v.partial(
          v.object({
            extra_data: v.pipe(v.any(), v.description('Additional execution data')),
            outputs_to_execute: v.pipe(
              v.array(v.string()),
              v.description('Output nodes to execute'),
            ),
            priority: v.pipe(v.number(), v.description('Execution priority')),
            prompt: v.pipe(v.any(), v.description('The workflow nodes')),
            prompt_id: v.pipe(v.string(), v.description('The prompt ID')),
          }),
        ),
        v.description('Full prompt execution data'),
      ),
      status: v.pipe(v.any(), v.description('Execution status and timeline information')),
    }),
  ),
  v.description('History entry with full prompt data'),
)

export type HistoryDetailEntry = v.InferOutput<typeof HistoryDetailEntrySchema>

export const HistoryDetailResponseSchema = v.pipe(
  v.record(v.string(), HistoryDetailEntrySchema),
  v.description(
    'Detailed execution history response for a specific prompt.\nReturns a dictionary with prompt_id as key and full history data as value.\n',
  ),
)

export type HistoryDetailResponse = v.InferOutput<typeof HistoryDetailResponseSchema>

export const HistoryEntrySchema = v.pipe(
  v.object({
    create_time: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Job creation timestamp (Unix timestamp in milliseconds)'),
      ),
    ),
    meta: v.optional(v.pipe(v.any(), v.description('Metadata about the execution and nodes'))),
    outputs: v.optional(
      v.pipe(v.any(), v.description('Output data from execution (generated images, files, etc.)')),
    ),
    prompt: v.optional(
      v.pipe(
        v.partial(
          v.object({
            extra_data: v.pipe(
              v.any(),
              v.description('Additional execution data (workflow removed from extra_pnginfo)'),
            ),
            priority: v.pipe(v.number(), v.description('Execution priority')),
            prompt_id: v.pipe(v.string(), v.description('The prompt ID')),
          }),
        ),
        v.description('Filtered prompt execution data (lightweight format)'),
      ),
    ),
    prompt_id: v.pipe(v.string(), v.description('Unique identifier for this prompt execution')),
    status: v.optional(v.pipe(v.any(), v.description('Execution status and timeline information'))),
    workflow_id: v.optional(
      v.pipe(v.string(), v.description('UUID identifying the workflow graph definition')),
    ),
  }),
  v.description('History entry with prompt_id and execution data'),
)

export type HistoryEntry = v.InferOutput<typeof HistoryEntrySchema>

export const HistoryManageRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      clear: v.pipe(
        v.boolean(),
        v.description('If true, clear all history for the authenticated user'),
      ),
      delete: v.pipe(v.array(v.string()), v.description('Array of job IDs to delete from history')),
    }),
  ),
  v.description('Request to manage history operations'),
)

export type HistoryManageRequest = v.InferOutput<typeof HistoryManageRequestSchema>

export const HistoryResponseSchema = v.pipe(
  v.object({
    history: v.pipe(
      v.array(HistoryEntrySchema),
      v.description('Array of history entries ordered by creation time (newest first)'),
    ),
  }),
  v.description(
    'Execution history response with history array.\nReturns an object with a "history" key containing an array of history entries.\nEach entry includes prompt_id as a property along with execution data.\n',
  ),
)

export type HistoryResponse = v.InferOutput<typeof HistoryResponseSchema>

export const JobOutputAssetSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the asset was created'),
    ),
    hash: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^blake3:[a-f0-9]{64}$/)),
        v.description('Blake3 hash of the asset content.'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the asset'),
    ),
    mime_type: v.optional(v.pipe(v.string(), v.description('MIME type of the asset'))),
    name: v.pipe(v.string(), v.description('Name of the asset file')),
    node_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('ID of the workflow node that produced this asset, if known'),
      ),
    ),
    output_index: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description("Zero-based index of this asset within the node's output slot, if known"),
      ),
    ),
    output_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Output slot key under the producing node (e.g. "images"), if known'),
      ),
    ),
    preview_url: v.optional(
      v.pipe(v.string(), v.description('Relative URL for asset preview/thumbnail')),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Size of the asset in bytes'),
      ),
    ),
  }),
  v.description(
    "An asset produced by a job, enriched with the per-output node context\n(`node_id`, `output_key`, `output_index`) correlated from the job's\nexecution outputs by content hash. The node-context fields are null\nwhen the asset cannot be matched to an output entry.\n",
  ),
)

export type JobOutputAsset = v.InferOutput<typeof JobOutputAssetSchema>

export const PaginationInfoSchema = v.pipe(
  v.object({
    has_more: v.pipe(
      v.boolean(),
      v.description('Whether more items are available beyond this page'),
    ),
    limit: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Items per page')),
    next_cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Opaque cursor for the next page. Pass this value as the `after`\nquery parameter on the next request. Empty or absent when there\nare no more results.\n',
        ),
      ),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Current offset (0-based). Deprecated: use cursor-based pagination.'),
      v.metadata({ deprecated: true }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'Total number of items matching filters (may be 0 when using cursor pagination)',
      ),
    ),
  }),
  v.description(
    'Pagination metadata included in list responses. Supports both legacy\noffset/limit pagination and cursor-based pagination. When cursor-based\npagination is used, `next_cursor` is the primary pagination token and\n`offset`/`total` may be zero.\n',
  ),
)

export type PaginationInfo = v.InferOutput<typeof PaginationInfoSchema>

export const JobAssetsResponseSchema = v.pipe(
  v.object({
    assets: v.pipe(
      v.array(JobOutputAssetSchema),
      v.description(
        "The job's output assets for the requested page (empty when the job produced none)",
      ),
    ),
    job_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the job these assets belong to'),
    ),
    pagination: PaginationInfoSchema,
  }),
  v.description('Paginated list of the assets produced by a single job.'),
)

export type JobAssetsResponse = v.InferOutput<typeof JobAssetsResponseSchema>

export const JobCancelResponseSchema = v.pipe(
  v.object({
    cancelled: v.pipe(
      v.boolean(),
      v.description(
        'True when a cancel event was successfully dispatched by this call.\nFalse when the job was already in a terminal or cancelling state,\nin which case the call is a no-op (still 200 — idempotent).\n',
      ),
    ),
  }),
  v.description(
    'Response for POST /api/jobs/{job_id}/cancel. Returned on both fresh cancels and idempotent no-ops.',
  ),
)

export type JobCancelResponse = v.InferOutput<typeof JobCancelResponseSchema>

export const JobDetailResponseSchema = v.pipe(
  v.object({
    create_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Job creation timestamp (Unix timestamp in milliseconds)'),
    ),
    execution_end_time: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
        ),
      ),
    ),
    execution_error: v.optional(
      v.pipe(
        ExecutionErrorSchema,
        v.description(
          'Detailed execution error from ComfyUI (only for failed jobs with structured error data)',
        ),
      ),
    ),
    execution_meta: v.optional(
      v.pipe(v.any(), v.description('Node-level execution metadata (only for terminal states)')),
    ),
    execution_start_time: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Workflow execution start timestamp (Unix milliseconds, only present once execution has started)',
        ),
      ),
    ),
    execution_status: v.optional(
      v.pipe(
        v.any(),
        v.description('ComfyUI execution status and timeline (only for terminal states)'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique job identifier'),
    ),
    outputs: v.optional(
      v.pipe(v.any(), v.description('Full outputs object from ComfyUI (only for terminal states)')),
    ),
    outputs_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of output files (omitted for non-terminal states)'),
      ),
    ),
    preview_output: v.optional(
      v.pipe(v.any(), v.description('Primary preview output (only for terminal states)')),
    ),
    previewable_outputs_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
        ),
      ),
    ),
    status: v.pipe(
      v.picklist(['pending', 'in_progress', 'completed', 'failed', 'cancelled']),
      v.description('User-friendly job status'),
    ),
    update_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Last update timestamp (Unix timestamp in milliseconds)'),
    ),
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "ID of the user that owns this job (see the `workspace_id`\ndescription above for why this is always the caller's own id\non a successful response).\n",
        ),
      ),
    ),
    workflow: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Full ComfyUI workflow (10-100KB, omitted if not available).\n\nSensitive credentials are redacted before the response is returned:\n`extra_data.api_key_comfy_org`, when present, is replaced with the\nliteral string `"[REDACTED]"`. The field is preserved (not removed)\nso existence checks still pass, but the value is not usable.\n',
        ),
      ),
    ),
    workflow_id: v.optional(
      v.pipe(v.string(), v.description('UUID identifying the workflow graph definition')),
    ),
    workflow_version_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "UUID of the cloud workflow version this job is pinned to, if the\nsubmission carried one (see PromptRequest's workflow_version_id).\nAbsent for jobs submitted without that association, including\nevery job submitted through the public API v2 today.\n",
        ),
      ),
    ),
    workspace_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "ID of the workspace that owns this job. A successful (200)\nresponse from this operation is only ever returned for the\ncaller's own job (see this operation's ownership-scoped\nquery), so this is always the caller's own workspace —\nconsumers that also need to correlate this job to its\nlive-progress broadcast channel (workspace+user scoped; see\nthe internal common/gateways/broadcast package) can use this\nvalue directly rather than resolving their own identity a\nsecond way.\n",
        ),
      ),
    ),
  }),
  v.description('Full job details including workflow and outputs'),
)

export type JobDetailResponse = v.InferOutput<typeof JobDetailResponseSchema>

export const JobEntrySchema = v.pipe(
  v.object({
    create_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Job creation timestamp (Unix timestamp in milliseconds)'),
    ),
    execution_end_time: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Workflow execution completion timestamp (Unix milliseconds, only present for terminal states)',
        ),
      ),
    ),
    execution_error: v.optional(
      v.pipe(
        ExecutionErrorSchema,
        v.description(
          'Detailed execution error from ComfyUI (only for failed jobs with structured error data)',
        ),
      ),
    ),
    execution_start_time: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Workflow execution start timestamp (Unix milliseconds, only present for terminal states)',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique job identifier'),
    ),
    outputs_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of output files (omitted for non-terminal states)'),
      ),
    ),
    preview_output: v.optional(
      v.pipe(v.any(), v.description('Primary preview output (only present for terminal states)')),
    ),
    previewable_outputs_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Count of outputs classified as previewable media types (images, video, audio, 3D, text) — a subset of outputs_count (omitted for non-terminal states)',
        ),
      ),
    ),
    status: v.pipe(
      v.picklist(['pending', 'in_progress', 'completed', 'failed', 'cancelled']),
      v.description('User-friendly job status'),
    ),
    workflow_id: v.optional(
      v.pipe(v.string(), v.description('UUID identifying the workflow graph definition')),
    ),
  }),
  v.description('Lightweight job data for list views (workflow and full outputs excluded)'),
)

export type JobEntry = v.InferOutput<typeof JobEntrySchema>

export const JobStatusResponseSchema = v.pipe(
  v.object({
    assigned_inference: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The inference instance assigned to this job (if any)'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the job was created'),
    ),
    error_message: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Error message if the job failed')),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The job ID'),
    ),
    last_state_update: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the job status was last changed'),
      ),
    ),
    status: v.pipe(
      v.picklist([
        'waiting_to_dispatch',
        'pending',
        'in_progress',
        'completed',
        'error',
        'cancelled',
      ]),
      v.description('Current job status'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the job was last updated'),
    ),
  }),
  v.description('Job status information'),
)

export type JobStatusResponse = v.InferOutput<typeof JobStatusResponseSchema>

export const JobsCancelRequestSchema = v.pipe(
  v.strictObject({
    job_ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.minLength(1),
        v.maxLength(100),
      ),
      v.description('Job identifiers (UUIDs) to cancel.'),
    ),
  }),
  v.description('Request to cancel multiple jobs by ID.'),
)

export type JobsCancelRequest = v.InferOutput<typeof JobsCancelRequestSchema>

export const JobsCancelResponseSchema = v.pipe(
  v.object({
    cancelled: v.pipe(
      v.array(v.string()),
      v.description(
        'Job IDs for which a cancel event was successfully dispatched by this\ncall. Jobs already in a terminal or cancelling state are idempotently\nskipped and will not appear here.\n',
      ),
    ),
  }),
  v.description('Response for POST /api/jobs/cancel.'),
)

export type JobsCancelResponse = v.InferOutput<typeof JobsCancelResponseSchema>

export const JobsListResponseSchema = v.pipe(
  v.object({
    jobs: v.pipe(
      v.array(JobEntrySchema),
      v.description('Array of jobs ordered by specified sort field'),
    ),
    pagination: PaginationInfoSchema,
  }),
  v.description('Paginated list of jobs for the authenticated user.'),
)

export type JobsListResponse = v.InferOutput<typeof JobsListResponseSchema>

export const ListAssetsResponseSchema = v.pipe(
  v.object({
    assets: v.pipe(v.array(AssetSchema), v.description('List of assets matching the query')),
    has_more: v.pipe(
      v.boolean(),
      v.description('Whether more assets are available beyond this page'),
    ),
    next_cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Opaque cursor to pass as the `after` query parameter to fetch the\nnext page. Omitted from the response when there are no more results.\n',
        ),
      ),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of assets matching the filters'),
    ),
  }),
  v.description('Paginated list of assets belonging to the authenticated user.'),
)

export type ListAssetsResponse = v.InferOutput<typeof ListAssetsResponseSchema>

export const TagInfoSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of assets using this tag'),
    ),
    name: v.pipe(v.string(), v.description('Tag name')),
  }),
  v.description('Metadata for a single tag that can be applied to assets.'),
)

export type TagInfo = v.InferOutput<typeof TagInfoSchema>

export const ListTagsResponseSchema = v.pipe(
  v.object({
    has_more: v.pipe(v.boolean(), v.description('Whether more tags are available')),
    tags: v.pipe(v.array(TagInfoSchema), v.description('List of tags')),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of tags')),
  }),
  v.description('Paginated list of available asset tags.'),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const ModelFileSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The filename of the model'),
      v.metadata({ examples: ['model.safetensors'] }),
    ),
    pathIndex: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Index of the path where this model is located'),
      v.metadata({ examples: [0] }),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('File size in bytes'),
      v.metadata({ examples: [1048576] }),
    ),
  }),
  v.description('Represents a model file with metadata'),
)

export type ModelFile = v.InferOutput<typeof ModelFileSchema>

export const ModelFolderSchema = v.pipe(
  v.object({
    folders: v.pipe(
      v.array(v.string()),
      v.description('List of paths where models of this type are stored'),
      v.metadata({ examples: [['checkpoints']] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the model folder'),
      v.metadata({ examples: ['checkpoints'] }),
    ),
  }),
  v.description('Represents a folder containing models'),
)

export type ModelFolder = v.InferOutput<typeof ModelFolderSchema>

export const NodeInfoSchema = v.pipe(
  v.partial(
    v.object({
      api_node: v.pipe(v.boolean(), v.description('Whether this is an API node')),
      category: v.pipe(v.string(), v.description('Category of the node')),
      deprecated: v.pipe(v.boolean(), v.description('Whether the node is deprecated')),
      description: v.pipe(v.string(), v.description('Description of the node')),
      display_name: v.pipe(v.string(), v.description('Display name of the node')),
      experimental: v.pipe(v.boolean(), v.description('Whether the node is experimental')),
      input: v.pipe(v.any(), v.description('Input specifications for the node')),
      input_order: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('Order of inputs for display'),
      ),
      name: v.pipe(v.string(), v.description('Internal name of the node')),
      output: v.pipe(v.array(v.string()), v.description('Output types of the node')),
      output_is_list: v.pipe(v.array(v.boolean()), v.description('Whether each output is a list')),
      output_name: v.pipe(v.array(v.string()), v.description('Names of the outputs')),
      output_node: v.pipe(v.boolean(), v.description('Whether this is an output node')),
      output_tooltips: v.pipe(v.array(v.string()), v.description('Tooltips for outputs')),
      python_module: v.pipe(v.string(), v.description('Python module implementing the node')),
    }),
  ),
  v.description('Metadata describing a single ComfyUI node type and its inputs/outputs.'),
)

export type NodeInfo = v.InferOutput<typeof NodeInfoSchema>

export const PromptErrorResponseSchema = v.pipe(
  v.any(),
  v.description('Error response for ComfyUI prompt execution.'),
)

export type PromptErrorResponse = v.InferOutput<typeof PromptErrorResponseSchema>

export const PromptInfoSchema = v.pipe(
  v.partial(
    v.object({
      exec_info: v.partial(
        v.object({
          queue_remaining: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of items remaining in the queue'),
          ),
        }),
      ),
    }),
  ),
  v.description('Metadata about the currently running and queued prompts.'),
)

export type PromptInfo = v.InferOutput<typeof PromptInfoSchema>

export const PromptRequestSchema = v.pipe(
  v.object({
    extra_data: v.optional(
      v.pipe(v.any(), v.description('Extra data to be associated with the prompt')),
    ),
    front: v.optional(
      v.pipe(v.boolean(), v.description('If true, adds the prompt to the front of the queue')),
    ),
    number: v.optional(
      v.pipe(
        v.number(),
        v.description('Priority number for the queue (lower numbers have higher priority)'),
      ),
    ),
    partial_execution_targets: v.optional(
      v.pipe(v.array(v.string()), v.description('List of node names to execute')),
    ),
    prompt: v.pipe(v.any(), v.description('The workflow graph to execute')),
    workflow_id: v.optional(
      v.pipe(
        v.string(),
        v.description('UUID identifying the cloud workflow entity to associate with this job'),
      ),
    ),
    workflow_metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Key/values echoed on the json websocket messages of this prompt that carry a `prompt_id`, so a client can tell which of its open workflows a message belongs to. Messages without a `prompt_id`, such as `status`, do not carry it, because a single socket serves every open workflow and such a message has no one owner. The server does not interpret the contents. Limited to 256 bytes serialised; a larger or non-object value is ignored. When this field is omitted, the server falls back to `{workflow_id: extra_data.extra_pnginfo.workflow.id}` if the submitted workflow carries an id, so a client that sends only the workflow gets the same messages. Note the `workflow_id` key a client typically sends here is the graph id from `extra_pnginfo.workflow.id`, which is not the same thing as the `workflow_id` field above.',
        ),
      ),
    ),
    workflow_version_id: v.optional(
      v.pipe(
        v.string(),
        v.description('UUID identifying the workflow version to associate with this job'),
      ),
    ),
  }),
  v.description('Request body for submitting a ComfyUI workflow prompt for execution.'),
)

export type PromptRequest = v.InferOutput<typeof PromptRequestSchema>

export const PromptResponseSchema = v.pipe(
  v.partial(
    v.object({
      node_errors: v.pipe(v.any(), v.description('Any errors in the nodes of the prompt')),
      number: v.pipe(v.number(), v.description('Priority number in the queue')),
      prompt_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the prompt execution'),
      ),
    }),
  ),
  v.description('Response returned after successfully queuing a workflow prompt.'),
)

export type PromptResponse = v.InferOutput<typeof PromptResponseSchema>

export const PublishWorkflowAssetsRequestSchema = v.pipe(
  v.object({
    asset_ids: v.pipe(
      v.array(v.string()),
      v.description('IDs of assets (inputs and models) to snapshot.'),
    ),
  }),
  v.description('Request body for publishing workflow assets to the Hub.'),
)

export type PublishWorkflowAssetsRequest = v.InferOutput<typeof PublishWorkflowAssetsRequestSchema>

export const PublishedWorkflowDetailSchema = v.pipe(
  v.object({
    assets: v.pipe(
      v.array(AssetInfoSchema),
      v.description('Published assets with their library status for the caller.'),
    ),
    listed: v.boolean(),
    name: v.pipe(v.string(), v.description('Human-readable workflow name.')),
    publish_time: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    share_id: v.string(),
    workflow_id: v.string(),
    workflow_json: v.pipe(v.any(), v.description('The workflow JSON content at publish time.')),
  }),
  v.description('Full detail of a publicly published workflow on the Hub.'),
)

export type PublishedWorkflowDetail = v.InferOutput<typeof PublishedWorkflowDetailSchema>

export const QueueInfoSchema = v.pipe(
  v.partial(
    v.object({
      queue_pending: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.array(v.any()), v.length(5)),
            v.description(
              'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
            ),
          ),
        ),
        v.description('Array of pending job items (ordered by creation time, oldest first)'),
      ),
      queue_running: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.array(v.any()), v.length(5)),
            v.description(
              'Queue item tuple format: [job_number, prompt_id, workflow_json, output_node_ids, metadata]\n- [0] job_number (integer): Position in queue (1-based)\n- [1] prompt_id (string): Job UUID\n- [2] workflow_json (object): Full ComfyUI workflow\n- [3] output_node_ids (array): Node IDs to return results from\n- [4] metadata (object): Contains {create_time: <milliseconds>}\n',
            ),
          ),
        ),
        v.description('Array of currently running job items'),
      ),
    }),
  ),
  v.description('Queue information with pending and running jobs'),
)

export type QueueInfo = v.InferOutput<typeof QueueInfoSchema>

export const QueueManageRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      clear: v.pipe(v.boolean(), v.description('If true, clear all pending jobs from the queue')),
      delete: v.pipe(
        v.array(v.string()),
        v.description(
          'Array of job IDs to cancel; pending and running jobs transition to cancelled',
        ),
      ),
    }),
  ),
  v.description('Request to manage queue operations'),
)

export type QueueManageRequest = v.InferOutput<typeof QueueManageRequestSchema>

export const QueueManageResponseSchema = v.pipe(
  v.partial(
    v.object({
      cleared: v.pipe(v.boolean(), v.description('Whether the queue was cleared')),
      deleted: v.pipe(
        v.array(v.string()),
        v.description('Array of job IDs that were successfully cancelled'),
      ),
    }),
  ),
  v.description('Response after a queue management action (delete or clear).'),
)

export type QueueManageResponse = v.InferOutput<typeof QueueManageResponseSchema>

export const SystemStatsResponseSchema = v.pipe(
  v.object({
    devices: v.array(
      v.object({
        name: v.pipe(v.string(), v.description('Device name')),
        type: v.pipe(v.string(), v.description('Device type')),
        vram_free: v.optional(v.pipe(v.number(), v.description('Free VRAM in bytes'))),
        vram_total: v.optional(v.pipe(v.number(), v.description('Total VRAM in bytes'))),
      }),
    ),
    system: v.object({
      argv: v.pipe(v.array(v.string()), v.description('Command line arguments')),
      cloud_version: v.optional(
        v.pipe(v.string(), v.description('Cloud ingest service version (commit hash)')),
      ),
      comfyui_frontend_version: v.optional(
        v.pipe(v.string(), v.description('ComfyUI frontend version (commit hash or tag)')),
      ),
      comfyui_version: v.pipe(v.string(), v.description('ComfyUI version')),
      deploy_environment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'How this ComfyUI instance is deployed (e.g. cloud, local-git, local-portable, local-desktop)',
          ),
        ),
      ),
      embedded_python: v.pipe(v.boolean(), v.description('Whether using embedded Python')),
      os: v.pipe(v.string(), v.description('Operating system')),
      python_version: v.pipe(v.string(), v.description('Python version')),
      pytorch_version: v.pipe(v.string(), v.description('PyTorch version')),
      ram_free: v.pipe(v.number(), v.description('Free RAM in bytes')),
      ram_total: v.pipe(v.number(), v.description('Total RAM in bytes')),
      workflow_templates_version: v.optional(
        v.pipe(v.string(), v.description('Workflow templates version')),
      ),
    }),
  }),
  v.description('System statistics response'),
)

export type SystemStatsResponse = v.InferOutput<typeof SystemStatsResponseSchema>

export const TagsModificationResponseSchema = v.pipe(
  v.object({
    added: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Tags that were successfully added (for add operation)'),
      ),
    ),
    already_present: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Tags that were already present (for add operation)'),
      ),
    ),
    not_present: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Tags that were not present (for remove operation)'),
      ),
    ),
    removed: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Tags that were successfully removed (for remove operation)'),
      ),
    ),
    total_tags: v.pipe(
      v.array(v.string()),
      v.description('All tags on the asset after the operation'),
    ),
  }),
  v.description('Response after adding, updating, or removing tags on an asset.'),
)

export type TagsModificationResponse = v.InferOutput<typeof TagsModificationResponseSchema>

export const TaskEntrySchema = v.pipe(
  v.object({
    completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When task completed or failed (null if not finished)'),
      ),
    ),
    create_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Task creation timestamp'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique task identifier'),
    ),
    started_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When task execution started (null if not started)'),
      ),
    ),
    status: v.pipe(
      v.picklist(['created', 'running', 'completed', 'failed']),
      v.description('Current task status'),
    ),
    task_name: v.pipe(v.string(), v.description('Task type name (e.g., model_upload)')),
  }),
  v.description('Task data for list views'),
)

export type TaskEntry = v.InferOutput<typeof TaskEntrySchema>

export const TaskResponseSchema = v.pipe(
  v.object({
    completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When task completed or failed (null if not finished)'),
      ),
    ),
    create_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Task creation timestamp'),
    ),
    error_message: v.optional(
      v.pipe(v.string(), v.description('Error message on failure (null if not failed)')),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique task identifier'),
    ),
    idempotency_key: v.pipe(
      v.string(),
      v.description('Caller-provided key for idempotent task creation'),
    ),
    payload: v.pipe(v.any(), v.description('Task input data')),
    result: v.optional(v.pipe(v.any(), v.description('Task output data (null if not completed)'))),
    started_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When task execution started (null if not started)'),
      ),
    ),
    status: v.pipe(
      v.picklist(['created', 'running', 'completed', 'failed']),
      v.description('Current task status'),
    ),
    task_name: v.pipe(v.string(), v.description('Task type name (e.g., model_upload)')),
    update_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Task last update timestamp'),
    ),
  }),
  v.description('Full task details including payload and result'),
)

export type TaskResponse = v.InferOutput<typeof TaskResponseSchema>

export const TasksListResponseSchema = v.pipe(
  v.object({
    pagination: PaginationInfoSchema,
    tasks: v.pipe(v.array(TaskEntrySchema), v.description('Array of tasks ordered by create_time')),
  }),
  v.description('Paginated list of background tasks for the authenticated user.'),
)

export type TasksListResponse = v.InferOutput<typeof TasksListResponseSchema>

export const UpdateWorkflowRequestSchema = v.pipe(
  v.partial(
    v.object({
      default_view: v.pipe(v.picklist(['workflow', 'app']), v.description('New default view mode')),
      description: v.pipe(v.string(), v.description('New description')),
      name: v.pipe(v.string(), v.description('New display name')),
    }),
  ),
  v.description('Request body for updating an existing saved workflow.'),
)

export type UpdateWorkflowRequest = v.InferOutput<typeof UpdateWorkflowRequestSchema>

export const UserDataResponseFullSchema = v.pipe(
  v.partial(
    v.object({
      modified: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('UNIX timestamp of the last modification in milliseconds.'),
      ),
      path: v.string(),
      size: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('User data listing entry with file metadata (path, size, modification time).'),
)

export type UserDataResponseFull = v.InferOutput<typeof UserDataResponseFullSchema>

export const UserResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Firebase UID of the authenticated user')),
    status: v.pipe(
      v.string(),
      v.description('User status (always "active" for authenticated users)'),
    ),
  }),
  v.description('User information response'),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const WorkflowForkedFromSchema = v.pipe(
  v.partial(v.object({ workflow_id: v.string(), workflow_version_id: v.string() })),
  v.description('Reference to the parent workflow from which this workflow was forked.'),
)

export type WorkflowForkedFrom = v.InferOutput<typeof WorkflowForkedFromSchema>

export const WorkflowResponseSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: v.string(),
    default_view: v.optional(v.picklist(['workflow', 'app'])),
    description: v.optional(v.string()),
    forked_from: v.optional(WorkflowForkedFromSchema),
    id: v.string(),
    latest_version: v.pipe(v.number(), v.integer()),
    name: v.optional(v.string()),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Full workflow entity including metadata and version history.'),
)

export type WorkflowResponse = v.InferOutput<typeof WorkflowResponseSchema>

export const WorkflowListResponseSchema = v.pipe(
  v.object({ data: v.array(WorkflowResponseSchema), pagination: PaginationInfoSchema }),
  v.description('Paginated list of saved workflows.'),
)

export type WorkflowListResponse = v.InferOutput<typeof WorkflowListResponseSchema>

export const WorkflowPublishInfoSchema = v.pipe(
  v.object({
    assets: v.pipe(
      v.array(AssetInfoSchema),
      v.description('Published assets (inputs and models).'),
    ),
    listed: v.boolean(),
    publish_time: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    share_id: v.string(),
    workflow_id: v.string(),
  }),
  v.description('Publishing metadata for a workflow shared to the Hub.'),
)

export type WorkflowPublishInfo = v.InferOutput<typeof WorkflowPublishInfoSchema>

export const WorkflowVersionContentResponseSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: v.string(),
    dependency_asset_ids: v.optional(v.array(v.string())),
    id: v.string(),
    version: v.pipe(v.number(), v.integer()),
    workflow_json: v.any(),
  }),
  v.description('Full workflow version including the serialized workflow JSON.'),
)

export type WorkflowVersionContentResponse = v.InferOutput<
  typeof WorkflowVersionContentResponseSchema
>

export const WorkflowVersionResponseSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: v.string(),
    id: v.string(),
    latest_version: v.pipe(v.number(), v.integer()),
    version: v.pipe(v.number(), v.integer()),
  }),
  v.description('Metadata for a single workflow version.'),
)

export type WorkflowVersionResponse = v.InferOutput<typeof WorkflowVersionResponseSchema>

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
  query: v.object({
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
  response: ListAssetsResponseSchema,
})

export const postApiAssetsHandler = defineHandler({
  form: v.object({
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
      v.pipe(v.string(), v.description('MIME type of the asset (e.g., "image/png", "video/mp4")')),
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
  response: AssetCreatedSchema,
})

export const getApiAssetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AssetSchema,
})

export const putApiAssetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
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
  response: AssetUpdatedSchema,
})

export const deleteApiAssetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiAssetsIdContentHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ disposition: v.optional(v.picklist(['inline', 'attachment']), 'attachment') }),
})

export const postApiAssetsIdTagsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    tags: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('Tags to add to the asset'),
    ),
  }),
  response: TagsModificationResponseSchema,
})

export const deleteApiAssetsIdTagsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    tags: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('Tags to remove from the asset'),
    ),
  }),
  response: TagsModificationResponseSchema,
})

export const postApiAssetsFromHashHandler = defineHandler({
  json: v.object({
    hash: v.pipe(
      v.pipe(v.string(), v.regex(/^blake3:[a-f0-9]{64}$/)),
      v.description('Blake3 content hash of the existing asset (blake3: prefix)'),
    ),
    mime_type: v.optional(
      v.pipe(v.string(), v.description('MIME type of the asset (e.g., "image/png", "video/mp4")')),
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
  response: AssetCreatedSchema,
})

export const headApiAssetsHashHashHandler = defineHandler({
  param: v.object({
    hash: v.pipe(
      v.pipe(v.string(), v.regex(/^blake3:[a-f0-9]{64}$/)),
      v.metadata({
        examples: ['blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678'],
      }),
    ),
  }),
})

export const postApiAssetsPruneHandler = defineHandler({
  response: v.partial(
    v.object({
      marked: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of assets marked as missing'),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          '"completed", or "cancelled" when a cancel stopped the prune part way; the assets it marked before that stay marked',
        ),
      ),
    }),
  ),
})

export const postApiAssetsSeedHandler = defineHandler({
  json: v.partial(
    v.object({
      roots: v.pipe(
        v.array(v.string()),
        v.description('Root folder paths to scan (if omitted, scans all)'),
      ),
    }),
  ),
  response: v.partial(v.object({ status: v.string() })),
})

export const postApiAssetsSeedCancelHandler = defineHandler({
  response: v.partial(v.object({ status: v.string() })),
})

export const getApiAssetsSeedStatusHandler = defineHandler({
  response: v.pipe(
    v.any(),
    v.description('Scan progress details (files scanned, total, status, etc.)'),
  ),
})

export const getApiAssetsTagsRefineHandler = defineHandler({
  query: v.object({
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
  response: AssetTagHistogramResponseSchema,
})

export const getApiBillingChurnkeyAuthHandler = defineHandler({
  response: ChurnkeyAuthResponseSchema,
})

export const getApiDefaultWorkflowHandler = defineHandler({ response: v.any() })

export const postApiDeployBundleHandler = defineHandler({
  json: v.pipe(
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
  response: v.object({
    bundle_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the bundle stops being readable (24 hours after creation).'),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The Create a Build wizard link that opens the bundle (/profile/builds/new?step=import&bundle=&workspace=&bundle_workspace=).',
      ),
    ),
    workspace_id: v.pipe(
      v.string(),
      v.description("The workspace the bundle belongs to (the credential's)."),
    ),
  }),
})

export const getApiDeploySummaryHandler = defineHandler({
  response: v.object({
    custom_nodes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Custom node packages found in the custom_nodes folders'),
    ),
    models: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Model files found across the model folders'),
    ),
  }),
})

export const getApiEmbeddingsHandler = defineHandler({ response: v.array(v.string()) })

export const getApiExperimentModelsHandler = defineHandler({ response: v.array(ModelFolderSchema) })

export const getApiExperimentModelsFolderHandler = defineHandler({
  param: v.object({ folder: v.pipe(v.string(), v.metadata({ examples: ['checkpoints'] })) }),
  response: v.array(ModelFileSchema),
})

export const getApiExtensionsHandler = defineHandler({
  response: v.pipe(
    v.array(v.string()),
    v.description('URL paths (relative to web root) of available extension JS files'),
  ),
})

export const getApiFeaturesHandler = defineHandler({
  response: v.partial(
    v.looseObject({
      agent: v.pipe(
        v.object({
          reason: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Why the host failed or crashed. Present whenever set, in any state (including starting after a crash).',
              ),
            ),
          ),
          state: v.picklist(['starting', 'ready', 'failed']),
        }),
        v.description(
          'Local ComfyUI only: lifecycle of the optional local agent host. Present only when the agent is enabled.',
        ),
      ),
      deploy_to_cloud: v.pipe(
        v.boolean(),
        v.description(
          'Local ComfyUI only: whether the UI should offer Deploy to Cloud. True when the server is not --offline and this installation has ever had a prompt queued by a non-browser client (a persistent marker in the user directory). A discovery hint only: it grants nothing, and the /api/deploy/* routes do not check it. Not settable with --feature-flag.',
        ),
      ),
      free_tier_balance: v.pipe(
        v.object({
          allowance: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total free jobs granted for the current period'),
          ),
          remaining: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Free jobs remaining (allowance - used, floored at 0)'),
          ),
          used: v.pipe(v.pipe(v.number(), v.integer()), v.description('Free jobs consumed so far')),
        }),
        v.description(
          'Free-tier job allowance for an authenticated non-paid (FREE-tier) user in the rollout. Absent for paid users and unauthenticated requests. Synthesized from config before a grant row exists so a brand-new user still sees their full allowance.',
        ),
      ),
      max_upload_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum upload size in bytes'),
      ),
      server_boot_id: v.pipe(
        v.string(),
        v.description(
          'Local ComfyUI only: a random id that is new on every server start. A client that reconnects and gets a different value knows the server restarted, so node definitions it loaded earlier may be stale. Not settable with --feature-flag.',
        ),
      ),
      supports_preview_metadata: v.pipe(
        v.boolean(),
        v.description('Whether the server supports preview metadata'),
      ),
    }),
  ),
})

export const postApiFeedbackHandler = defineHandler({
  json: FeedbackRequestSchema,
  response: FeedbackResponseSchema,
})

export const getApiFilesMaskLayersHandler = defineHandler({
  query: v.object({ filename: v.pipe(v.string(), v.metadata({ examples: ['abc123def456.png'] })) }),
  response: v.partial(
    v.object({
      mask: v.pipe(v.nullable(v.string()), v.description('Filename of the mask layer')),
      paint: v.pipe(v.nullable(v.string()), v.description('Filename of the paint strokes layer')),
      painted: v.pipe(v.nullable(v.string()), v.description('Filename of the painted image layer')),
      painted_masked: v.pipe(
        v.nullable(v.string()),
        v.description('Filename of the final composite layer'),
      ),
    }),
  ),
})

export const postApiFreeHandler = defineHandler({
  json: v.partial(
    v.object({
      free_memory: v.pipe(
        v.boolean(),
        v.description('Run garbage collection and free cached memory'),
      ),
      unload_models: v.pipe(v.boolean(), v.description('Unload all models from VRAM/RAM')),
    }),
  ),
})

export const getApiGlobalSubgraphsHandler = defineHandler({
  response: v.record(v.string(), GlobalSubgraphInfoSchema),
})

export const getApiGlobalSubgraphsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GlobalSubgraphDataSchema,
})

export const postApiHistoryHandler = defineHandler({ json: HistoryManageRequestSchema })

export const getApiHistoryV2Handler = defineHandler({
  query: v.object({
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
  response: HistoryResponseSchema,
})

export const getApiHistoryV2PromptIdHandler = defineHandler({
  param: v.object({ prompt_id: v.string() }),
  response: HistoryDetailResponseSchema,
})

export const getApiI18nHandler = defineHandler({
  response: v.pipe(v.any(), v.description('Nested map of locale to translation key-value pairs')),
})

export const postApiInterruptHandler = defineHandler({})

export const getApiJobJobIdStatusHandler = defineHandler({
  param: v.object({
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: JobStatusResponseSchema,
})

export const getApiJobsHandler = defineHandler({
  query: v.object({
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
  response: JobsListResponseSchema,
})

export const getApiJobsJobIdHandler = defineHandler({
  param: v.object({
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ short_link: v.picklist(['ephemeral_tool_chain', 'default']) })),
  response: JobDetailResponseSchema,
})

export const getApiJobsJobIdAssetsHandler = defineHandler({
  param: v.object({
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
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
  response: JobAssetsResponseSchema,
})

export const postApiJobsJobIdCancelHandler = defineHandler({
  param: v.object({
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: JobCancelResponseSchema,
})

export const postApiJobsCancelHandler = defineHandler({
  json: JobsCancelRequestSchema,
  response: JobsCancelResponseSchema,
})

export const getApiNodeReplacementsHandler = defineHandler({ response: v.any() })

export const getApiObjectInfoHandler = defineHandler({
  response: v.record(v.string(), NodeInfoSchema),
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
  response: v.pipe(v.any(), v.description('User settings as key-value pairs')),
})

export const postApiSettingsHandler = defineHandler({
  json: v.pipe(v.any(), v.description('Settings to update as key-value pairs')),
  response: v.pipe(v.any(), v.description('Updated user settings')),
})

export const getApiSettingsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.partial(v.object({ value: v.pipe(v.any(), v.description('The setting value')) })),
    v.description('Setting value response'),
  ),
})

export const postApiSettingsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(v.any(), v.description('New value for the setting')),
  response: v.pipe(
    v.partial(v.object({ value: v.pipe(v.any(), v.description('The updated setting value')) })),
    v.description('Updated setting value response'),
  ),
})

export const getApiSystemStatsHandler = defineHandler({ response: SystemStatsResponseSchema })

export const getApiTagsHandler = defineHandler({
  query: v.object({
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
  response: ListTagsResponseSchema,
})

export const getApiTasksHandler = defineHandler({
  query: v.object({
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
  response: TasksListResponseSchema,
})

export const getApiTasksTaskIdHandler = defineHandler({
  param: v.object({
    task_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TaskResponseSchema,
})

export const postApiUploadImageHandler = defineHandler({
  form: v.object({
    image: v.pipe(v.file(), v.description('The image file to upload')),
    overwrite: v.optional(
      v.pipe(v.string(), v.description('Whether to overwrite existing file (true/false)')),
    ),
    subfolder: v.optional(v.pipe(v.string(), v.description('Optional subfolder path'))),
    type: v.optional(v.pipe(v.string(), v.description('Upload type (defaults to "output")'))),
  }),
  response: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Filename of the uploaded image')),
      subfolder: v.pipe(v.string(), v.description('Subfolder path where image was saved')),
      type: v.pipe(v.string(), v.description('Type of upload (e.g., "output")')),
    }),
  ),
})

export const postApiUploadMaskHandler = defineHandler({
  form: v.object({
    image: v.pipe(v.file(), v.description('The mask image file to upload')),
    original_ref: v.pipe(
      v.string(),
      v.description('JSON string containing reference to the original image'),
    ),
  }),
  response: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Filename of the uploaded mask')),
      subfolder: v.pipe(v.string(), v.description('Subfolder path where mask was saved')),
      type: v.pipe(v.string(), v.description('Type of upload (e.g., "output")')),
    }),
  ),
})

export const getApiUserHandler = defineHandler({ response: UserResponseSchema })

export const getApiUserdataHandler = defineHandler({
  query: v.object({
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
  response: GetUserDataResponseFullSchema,
})

export const getApiUserdataFileHandler = defineHandler({ param: v.object({ file: v.string() }) })

export const postApiUserdataFileHandler = defineHandler({
  param: v.object({ file: v.string() }),
  query: v.object({
    overwrite: v.optional(v.picklist(['true', 'false']), 'true'),
    full_info: v.optional(v.picklist(['true', 'false']), 'false'),
  }),
  response: UserDataResponseFullSchema,
})

export const deleteApiUserdataFileHandler = defineHandler({ param: v.object({ file: v.string() }) })

export const postApiUserdataFileMoveDestHandler = defineHandler({
  param: v.object({ file: v.string(), dest: v.string() }),
  query: v.object({ overwrite: v.optional(v.picklist(['true', 'false']), 'true') }),
  response: UserDataResponseFullSchema,
})

export const getApiUserdataFilePublishHandler = defineHandler({
  param: v.object({ file: v.string() }),
  response: WorkflowPublishInfoSchema,
})

export const postApiUserdataFilePublishHandler = defineHandler({
  param: v.object({ file: v.string() }),
  json: PublishWorkflowAssetsRequestSchema,
  response: WorkflowPublishInfoSchema,
})

export const getApiUsersHandler = defineHandler({
  response: v.object({
    migrated: v.pipe(
      v.boolean(),
      v.description('Whether user data has been migrated (always true in cloud)'),
    ),
    storage: v.pipe(
      v.string(),
      v.description('Where user data is stored (always "server" in cloud)'),
    ),
  }),
})

export const getApiVhsQueryvideoHandler = defineHandler({
  query: v.object({ filename: v.string() }),
  response: v.object({
    source: v.pipe(
      v.object({
        duration: v.pipe(v.number(), v.description('Duration in seconds')),
        fps: v.pipe(v.number(), v.description('Frames per second')),
        frames: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total frame count')),
        size: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
          v.description('[width, height] in pixels'),
        ),
      }),
      v.description('Source video metadata'),
    ),
  }),
})

export const getApiViewHandler = defineHandler({
  query: v.object({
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
})

export const getApiWorkflowTemplatesHandler = defineHandler({
  response: v.pipe(v.object({}), v.description('Empty object for workflow templates')),
})

export const getApiWorkflowsHandler = defineHandler({
  query: v.object({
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
  response: WorkflowListResponseSchema,
})

export const postApiWorkflowsHandler = defineHandler({
  json: CreateWorkflowRequestSchema,
  response: WorkflowResponseSchema,
})

export const getApiWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ workflow_id: v.string() }),
  response: WorkflowResponseSchema,
})

export const deleteApiWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ workflow_id: v.string() }),
})

export const patchApiWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ workflow_id: v.string() }),
  json: UpdateWorkflowRequestSchema,
  response: WorkflowResponseSchema,
})

export const getApiWorkflowsWorkflowIdContentHandler = defineHandler({
  param: v.object({ workflow_id: v.string() }),
  response: WorkflowVersionContentResponseSchema,
})

export const postApiWorkflowsWorkflowIdForkHandler = defineHandler({
  param: v.object({ workflow_id: v.string() }),
  json: ForkWorkflowRequestSchema,
  response: WorkflowResponseSchema,
})

export const postApiWorkflowsWorkflowIdVersionsHandler = defineHandler({
  param: v.object({ workflow_id: v.string() }),
  json: CreateWorkflowVersionRequestSchema,
  response: WorkflowVersionResponseSchema,
})

export const getApiWorkflowsPublishedShareIdHandler = defineHandler({
  param: v.object({ share_id: v.string() }),
  response: PublishedWorkflowDetailSchema,
})

export const getHealthHandler = defineHandler({})

export const getInternalFolderPathsHandler = defineHandler({
  response: v.pipe(
    v.record(v.string(), v.array(v.array(v.string()))),
    v.description('Map of folder type name to list of path entries'),
  ),
})

export const getInternalLogsHandler = defineHandler({})

export const getInternalLogsRawHandler = defineHandler({
  response: v.partial(
    v.object({
      entries: v.array(
        v.partial(
          v.object({
            m: v.pipe(v.string(), v.description('Message')),
            t: v.pipe(v.number(), v.description('Timestamp')),
          }),
        ),
      ),
      size: v.partial(
        v.object({ cols: v.pipe(v.number(), v.integer()), rows: v.pipe(v.number(), v.integer()) }),
      ),
    }),
  ),
})

export const patchInternalLogsSubscribeHandler = defineHandler({
  json: v.object({
    clientId: v.pipe(v.string(), v.description('WebSocket client ID')),
    enabled: v.pipe(v.boolean(), v.description('Enable or disable log streaming for this client')),
  }),
})
