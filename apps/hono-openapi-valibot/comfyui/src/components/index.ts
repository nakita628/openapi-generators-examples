import * as v from 'valibot'

export const AssetSchema = v.pipe(
  v.pipe(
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
      tags: v.optional(
        v.pipe(v.array(v.string()), v.description('Tags associated with the asset')),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the asset was last updated'),
      ),
      user_metadata: v.optional(
        v.pipe(v.any(), v.description('Custom user metadata for the asset')),
      ),
    }),
    v.description('Represents a user-owned asset (image, video, or other generated output).'),
  ),
  v.metadata({ ref: 'Asset' }),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetCreatedSchema = v.pipe(
  v.pipe(
    v.intersect([
      AssetSchema,
      v.object({
        created_new: v.pipe(
          v.boolean(),
          v.description(
            'Whether this was a new asset creation (true) or returned existing (false)',
          ),
        ),
      }),
    ]),
    v.description('Response returned when a new asset is successfully created.'),
  ),
  v.metadata({ ref: 'AssetCreated' }),
)

export type AssetCreated = v.InferOutput<typeof AssetCreatedSchema>

export const AssetInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AssetInfo' }),
)

export type AssetInfo = v.InferOutput<typeof AssetInfoSchema>

export const AssetTagHistogramResponseSchema = v.pipe(
  v.pipe(
    v.object({
      tag_counts: v.pipe(
        v.record(v.string(), v.pipe(v.number(), v.integer())),
        v.description('Map of tag names to their occurrence counts on matching assets'),
        v.metadata({ examples: [{ checkpoint: 32, lora: 193, vae: 6 }] }),
      ),
    }),
    v.description('Histogram of tag counts used for refining asset search results.'),
  ),
  v.metadata({ ref: 'AssetTagHistogramResponse' }),
)

export type AssetTagHistogramResponse = v.InferOutput<typeof AssetTagHistogramResponseSchema>

export const AssetUpdatedSchema = v.pipe(
  v.pipe(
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
      tags: v.optional(
        v.pipe(v.array(v.string()), v.description('Tags associated with the asset')),
      ),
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
  ),
  v.metadata({ ref: 'AssetUpdated' }),
)

export type AssetUpdated = v.InferOutput<typeof AssetUpdatedSchema>

export const ChurnkeyAuthResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ChurnkeyAuthResponse' }),
)

export type ChurnkeyAuthResponse = v.InferOutput<typeof ChurnkeyAuthResponseSchema>

export const CreateWorkflowRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateWorkflowRequest' }),
)

export type CreateWorkflowRequest = v.InferOutput<typeof CreateWorkflowRequestSchema>

export const CreateWorkflowVersionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      base_version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The version number this change is based on (for optimistic concurrency)'),
      ),
      workflow_json: v.pipe(v.any(), v.description('The updated ComfyUI workflow JSON')),
    }),
    v.description('Request body for creating a new version of a saved workflow.'),
  ),
  v.metadata({ ref: 'CreateWorkflowVersionRequest' }),
)

export type CreateWorkflowVersionRequest = v.InferOutput<typeof CreateWorkflowVersionRequestSchema>

export const DeployToCloudErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeployToCloudError' }),
)

export type DeployToCloudError = v.InferOutput<typeof DeployToCloudErrorSchema>

export const ErrorResponseSchema = v.pipe(
  v.pipe(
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
    v.description(
      'Standard error response with a machine-readable code and human-readable message.',
    ),
  ),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ExecutionErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExecutionError' }),
)

export type ExecutionError = v.InferOutput<typeof ExecutionErrorSchema>

export const FeedbackRequestSchema = v.pipe(
  v.pipe(
    v.object({
      content: v.optional(v.pipe(v.string(), v.description('The feedback content or message'))),
      metadata: v.optional(
        v.pipe(v.any(), v.description('Additional metadata about the feedback')),
      ),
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
  ),
  v.metadata({ ref: 'FeedbackRequest' }),
)

export type FeedbackRequest = v.InferOutput<typeof FeedbackRequestSchema>

export const FeedbackResponseSchema = v.pipe(
  v.pipe(v.object({}), v.description('Response after submitting feedback')),
  v.metadata({ ref: 'FeedbackResponse' }),
)

export type FeedbackResponse = v.InferOutput<typeof FeedbackResponseSchema>

export const ForkWorkflowRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.optional(v.pipe(v.string(), v.description('Name for the forked workflow'))),
      source_version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Version number to fork from'),
      ),
    }),
    v.description("Request body for forking an existing workflow into the user's account."),
  ),
  v.metadata({ ref: 'ForkWorkflowRequest' }),
)

export type ForkWorkflowRequest = v.InferOutput<typeof ForkWorkflowRequestSchema>

export const GetUserDataResponseFullFileSchema = v.pipe(
  v.pipe(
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
        path: v.pipe(
          v.string(),
          v.description('File name or path relative to the user directory.'),
        ),
        size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes.')),
      }),
    ),
    v.description('Individual file entry within a full user data response.'),
  ),
  v.metadata({ ref: 'GetUserDataResponseFullFile' }),
)

export type GetUserDataResponseFullFile = v.InferOutput<typeof GetUserDataResponseFullFileSchema>

export const GetUserDataResponseFullSchema = v.pipe(
  v.pipe(
    v.array(GetUserDataResponseFullFileSchema),
    v.description(
      'List of user data file entries (each with path, size, and modification time) returned when full_info=true.',
    ),
  ),
  v.metadata({ ref: 'GetUserDataResponseFull' }),
)

export type GetUserDataResponseFull = v.InferOutput<typeof GetUserDataResponseFullSchema>

export const GlobalSubgraphDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GlobalSubgraphData' }),
)

export type GlobalSubgraphData = v.InferOutput<typeof GlobalSubgraphDataSchema>

export const GlobalSubgraphInfoSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.optional(
        v.pipe(
          v.string(),
          v.description('The full subgraph JSON data (may be empty in list view)'),
        ),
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
  ),
  v.metadata({ ref: 'GlobalSubgraphInfo' }),
)

export type GlobalSubgraphInfo = v.InferOutput<typeof GlobalSubgraphInfoSchema>

export const HistoryDetailEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HistoryDetailEntry' }),
)

export type HistoryDetailEntry = v.InferOutput<typeof HistoryDetailEntrySchema>

export const HistoryDetailResponseSchema = v.pipe(
  v.pipe(
    v.record(v.string(), HistoryDetailEntrySchema),
    v.description(
      'Detailed execution history response for a specific prompt.\nReturns a dictionary with prompt_id as key and full history data as value.\n',
    ),
  ),
  v.metadata({ ref: 'HistoryDetailResponse' }),
)

export type HistoryDetailResponse = v.InferOutput<typeof HistoryDetailResponseSchema>

export const HistoryEntrySchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.any(),
          v.description('Output data from execution (generated images, files, etc.)'),
        ),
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
      status: v.optional(
        v.pipe(v.any(), v.description('Execution status and timeline information')),
      ),
      workflow_id: v.optional(
        v.pipe(v.string(), v.description('UUID identifying the workflow graph definition')),
      ),
    }),
    v.description('History entry with prompt_id and execution data'),
  ),
  v.metadata({ ref: 'HistoryEntry' }),
)

export type HistoryEntry = v.InferOutput<typeof HistoryEntrySchema>

export const HistoryManageRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        clear: v.pipe(
          v.boolean(),
          v.description('If true, clear all history for the authenticated user'),
        ),
        delete: v.pipe(
          v.array(v.string()),
          v.description('Array of job IDs to delete from history'),
        ),
      }),
    ),
    v.description('Request to manage history operations'),
  ),
  v.metadata({ ref: 'HistoryManageRequest' }),
)

export type HistoryManageRequest = v.InferOutput<typeof HistoryManageRequestSchema>

export const HistoryResponseSchema = v.pipe(
  v.pipe(
    v.object({
      history: v.pipe(
        v.array(HistoryEntrySchema),
        v.description('Array of history entries ordered by creation time (newest first)'),
      ),
    }),
    v.description(
      'Execution history response with history array.\nReturns an object with a "history" key containing an array of history entries.\nEach entry includes prompt_id as a property along with execution data.\n',
    ),
  ),
  v.metadata({ ref: 'HistoryResponse' }),
)

export type HistoryResponse = v.InferOutput<typeof HistoryResponseSchema>

export const JobOutputAssetSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'JobOutputAsset' }),
)

export type JobOutputAsset = v.InferOutput<typeof JobOutputAssetSchema>

export const PaginationInfoSchema = v.pipe(
  v.pipe(
    v.object({
      has_more: v.pipe(
        v.boolean(),
        v.description('Whether more items are available beyond this page'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Items per page'),
      ),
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
  ),
  v.metadata({ ref: 'PaginationInfo' }),
)

export type PaginationInfo = v.InferOutput<typeof PaginationInfoSchema>

export const JobAssetsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'JobAssetsResponse' }),
)

export type JobAssetsResponse = v.InferOutput<typeof JobAssetsResponseSchema>

export const JobCancelResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'JobCancelResponse' }),
)

export type JobCancelResponse = v.InferOutput<typeof JobCancelResponseSchema>

export const JobDetailResponseSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.any(),
          v.description('Full outputs object from ComfyUI (only for terminal states)'),
        ),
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
  ),
  v.metadata({ ref: 'JobDetailResponse' }),
)

export type JobDetailResponse = v.InferOutput<typeof JobDetailResponseSchema>

export const JobEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'JobEntry' }),
)

export type JobEntry = v.InferOutput<typeof JobEntrySchema>

export const JobStatusResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'JobStatusResponse' }),
)

export type JobStatusResponse = v.InferOutput<typeof JobStatusResponseSchema>

export const JobsCancelRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'JobsCancelRequest' }),
)

export type JobsCancelRequest = v.InferOutput<typeof JobsCancelRequestSchema>

export const JobsCancelResponseSchema = v.pipe(
  v.pipe(
    v.object({
      cancelled: v.pipe(
        v.array(v.string()),
        v.description(
          'Job IDs for which a cancel event was successfully dispatched by this\ncall. Jobs already in a terminal or cancelling state are idempotently\nskipped and will not appear here.\n',
        ),
      ),
    }),
    v.description('Response for POST /api/jobs/cancel.'),
  ),
  v.metadata({ ref: 'JobsCancelResponse' }),
)

export type JobsCancelResponse = v.InferOutput<typeof JobsCancelResponseSchema>

export const JobsListResponseSchema = v.pipe(
  v.pipe(
    v.object({
      jobs: v.pipe(
        v.array(JobEntrySchema),
        v.description('Array of jobs ordered by specified sort field'),
      ),
      pagination: PaginationInfoSchema,
    }),
    v.description('Paginated list of jobs for the authenticated user.'),
  ),
  v.metadata({ ref: 'JobsListResponse' }),
)

export type JobsListResponse = v.InferOutput<typeof JobsListResponseSchema>

export const ListAssetsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListAssetsResponse' }),
)

export type ListAssetsResponse = v.InferOutput<typeof ListAssetsResponseSchema>

export const TagInfoSchema = v.pipe(
  v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of assets using this tag'),
      ),
      name: v.pipe(v.string(), v.description('Tag name')),
    }),
    v.description('Metadata for a single tag that can be applied to assets.'),
  ),
  v.metadata({ ref: 'TagInfo' }),
)

export type TagInfo = v.InferOutput<typeof TagInfoSchema>

export const ListTagsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      has_more: v.pipe(v.boolean(), v.description('Whether more tags are available')),
      tags: v.pipe(v.array(TagInfoSchema), v.description('List of tags')),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of tags')),
    }),
    v.description('Paginated list of available asset tags.'),
  ),
  v.metadata({ ref: 'ListTagsResponse' }),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const ModelFileSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ModelFile' }),
)

export type ModelFile = v.InferOutput<typeof ModelFileSchema>

export const ModelFolderSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ModelFolder' }),
)

export type ModelFolder = v.InferOutput<typeof ModelFolderSchema>

export const NodeInfoSchema = v.pipe(
  v.pipe(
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
        output_is_list: v.pipe(
          v.array(v.boolean()),
          v.description('Whether each output is a list'),
        ),
        output_name: v.pipe(v.array(v.string()), v.description('Names of the outputs')),
        output_node: v.pipe(v.boolean(), v.description('Whether this is an output node')),
        output_tooltips: v.pipe(v.array(v.string()), v.description('Tooltips for outputs')),
        python_module: v.pipe(v.string(), v.description('Python module implementing the node')),
      }),
    ),
    v.description('Metadata describing a single ComfyUI node type and its inputs/outputs.'),
  ),
  v.metadata({ ref: 'NodeInfo' }),
)

export type NodeInfo = v.InferOutput<typeof NodeInfoSchema>

export const PromptErrorResponseSchema = v.pipe(
  v.pipe(v.any(), v.description('Error response for ComfyUI prompt execution.')),
  v.metadata({ ref: 'PromptErrorResponse' }),
)

export type PromptErrorResponse = v.InferOutput<typeof PromptErrorResponseSchema>

export const PromptInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PromptInfo' }),
)

export type PromptInfo = v.InferOutput<typeof PromptInfoSchema>

export const PromptRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PromptRequest' }),
)

export type PromptRequest = v.InferOutput<typeof PromptRequestSchema>

export const PromptResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PromptResponse' }),
)

export type PromptResponse = v.InferOutput<typeof PromptResponseSchema>

export const PublishWorkflowAssetsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      asset_ids: v.pipe(
        v.array(v.string()),
        v.description('IDs of assets (inputs and models) to snapshot.'),
      ),
    }),
    v.description('Request body for publishing workflow assets to the Hub.'),
  ),
  v.metadata({ ref: 'PublishWorkflowAssetsRequest' }),
)

export type PublishWorkflowAssetsRequest = v.InferOutput<typeof PublishWorkflowAssetsRequestSchema>

export const PublishedWorkflowDetailSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PublishedWorkflowDetail' }),
)

export type PublishedWorkflowDetail = v.InferOutput<typeof PublishedWorkflowDetailSchema>

export const QueueInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'QueueInfo' }),
)

export type QueueInfo = v.InferOutput<typeof QueueInfoSchema>

export const QueueManageRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'QueueManageRequest' }),
)

export type QueueManageRequest = v.InferOutput<typeof QueueManageRequestSchema>

export const QueueManageResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'QueueManageResponse' }),
)

export type QueueManageResponse = v.InferOutput<typeof QueueManageResponseSchema>

export const SystemStatsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SystemStatsResponse' }),
)

export type SystemStatsResponse = v.InferOutput<typeof SystemStatsResponseSchema>

export const TagsModificationResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'TagsModificationResponse' }),
)

export type TagsModificationResponse = v.InferOutput<typeof TagsModificationResponseSchema>

export const TaskEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'TaskEntry' }),
)

export type TaskEntry = v.InferOutput<typeof TaskEntrySchema>

export const TaskResponseSchema = v.pipe(
  v.pipe(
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
      result: v.optional(
        v.pipe(v.any(), v.description('Task output data (null if not completed)')),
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
  ),
  v.metadata({ ref: 'TaskResponse' }),
)

export type TaskResponse = v.InferOutput<typeof TaskResponseSchema>

export const TasksListResponseSchema = v.pipe(
  v.pipe(
    v.object({
      pagination: PaginationInfoSchema,
      tasks: v.pipe(
        v.array(TaskEntrySchema),
        v.description('Array of tasks ordered by create_time'),
      ),
    }),
    v.description('Paginated list of background tasks for the authenticated user.'),
  ),
  v.metadata({ ref: 'TasksListResponse' }),
)

export type TasksListResponse = v.InferOutput<typeof TasksListResponseSchema>

export const UpdateWorkflowRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        default_view: v.pipe(
          v.picklist(['workflow', 'app']),
          v.description('New default view mode'),
        ),
        description: v.pipe(v.string(), v.description('New description')),
        name: v.pipe(v.string(), v.description('New display name')),
      }),
    ),
    v.description('Request body for updating an existing saved workflow.'),
  ),
  v.metadata({ ref: 'UpdateWorkflowRequest' }),
)

export type UpdateWorkflowRequest = v.InferOutput<typeof UpdateWorkflowRequestSchema>

export const UserDataResponseFullSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UserDataResponseFull' }),
)

export type UserDataResponseFull = v.InferOutput<typeof UserDataResponseFullSchema>

export const UserResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('Firebase UID of the authenticated user')),
      status: v.pipe(
        v.string(),
        v.description('User status (always "active" for authenticated users)'),
      ),
    }),
    v.description('User information response'),
  ),
  v.metadata({ ref: 'UserResponse' }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const WorkflowForkedFromSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ workflow_id: v.string(), workflow_version_id: v.string() })),
    v.description('Reference to the parent workflow from which this workflow was forked.'),
  ),
  v.metadata({ ref: 'WorkflowForkedFrom' }),
)

export type WorkflowForkedFrom = v.InferOutput<typeof WorkflowForkedFromSchema>

export const WorkflowResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WorkflowResponse' }),
)

export type WorkflowResponse = v.InferOutput<typeof WorkflowResponseSchema>

export const WorkflowListResponseSchema = v.pipe(
  v.pipe(
    v.object({ data: v.array(WorkflowResponseSchema), pagination: PaginationInfoSchema }),
    v.description('Paginated list of saved workflows.'),
  ),
  v.metadata({ ref: 'WorkflowListResponse' }),
)

export type WorkflowListResponse = v.InferOutput<typeof WorkflowListResponseSchema>

export const WorkflowPublishInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WorkflowPublishInfo' }),
)

export type WorkflowPublishInfo = v.InferOutput<typeof WorkflowPublishInfoSchema>

export const WorkflowVersionContentResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WorkflowVersionContentResponse' }),
)

export type WorkflowVersionContentResponse = v.InferOutput<
  typeof WorkflowVersionContentResponseSchema
>

export const WorkflowVersionResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WorkflowVersionResponse' }),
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
