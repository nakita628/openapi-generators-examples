import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalSubgraphInfoSchema,
  ModelFileSchema,
  ModelFolderSchema,
  NodeInfoSchema,
} from '../../components/schemas'

export const ApiModel = {
  listAssetsQuery: t.Object({
    include_tags: t.Optional(t.Array(t.String())),
    exclude_tags: t.Optional(t.Array(t.String())),
    tags_all: t.Optional(t.Array(t.String())),
    tags_any: t.Optional(t.Array(t.String())),
    tags_none: t.Optional(t.Array(t.String())),
    name_contains: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 20 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(
      t.UnionEnum(['name', 'created_at', 'updated_at', 'size', 'last_access_time'], {
        default: 'created_at',
      }),
    ),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    include_public: t.Optional(t.Boolean({ default: true })),
    hash: t.Optional(t.String()),
    after: t.Optional(t.String()),
  }),
  createAssetBody: t.Form({
    file: t.File({ description: 'The asset file to upload' }),
    hash: t.Optional(
      t.String({
        pattern: '^(blake3|sha256):[a-f0-9]{64}$',
        description: 'Content hash of the file.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Optional asset ID for idempotent creation. If provided and asset exists, returns existing asset.',
      }),
    ),
    mime_type: t.Optional(
      t.String({ description: 'MIME type of the asset (e.g., "image/png", "video/mp4")' }),
    ),
    name: t.Optional(t.String({ description: 'Display name for the asset' })),
    preview_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Optional preview asset ID. If not provided, images will use their own ID as preview.',
      }),
    ),
    tags: t.Optional(
      t.String({
        description:
          'JSON-encoded array of freeform tag strings, e.g. \'["models","checkpoint"]\'. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
      }),
    ),
    user_metadata: t.Optional(t.String({ description: 'Custom JSON metadata as a string' })),
  }),
  getAssetByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateAssetParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateAssetBody: t.Object(
    {
      mime_type: t.Optional(t.String({ description: 'Updated MIME type of the asset' })),
      name: t.Optional(t.String({ description: 'New display name for the asset' })),
      preview_id: t.Optional(t.String({ format: 'uuid', description: 'Updated preview asset ID' })),
      user_metadata: t.Optional(t.Object({}, { description: 'Updated custom metadata' })),
    },
    { minProperties: 1 },
  ),
  deleteAssetParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getAssetContentParams: t.Object({ id: t.String() }),
  getAssetContentQuery: t.Object({
    disposition: t.Optional(t.UnionEnum(['inline', 'attachment'], { default: 'attachment' })),
  }),
  addAssetTagsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  addAssetTagsBody: t.Object({
    tags: t.Array(t.String(), { minItems: 1, description: 'Tags to add to the asset' }),
  }),
  removeAssetTagsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  removeAssetTagsBody: t.Object({
    tags: t.Array(t.String(), { minItems: 1, description: 'Tags to remove from the asset' }),
  }),
  createAssetFromHashBody: t.Object({
    hash: t.String({
      pattern: '^blake3:[a-f0-9]{64}$',
      description: 'Blake3 content hash of the existing asset (blake3: prefix)',
    }),
    mime_type: t.Optional(
      t.String({ description: 'MIME type of the asset (e.g., "image/png", "video/mp4")' }),
    ),
    name: t.Optional(t.String({ description: 'Display name for the asset reference (optional)' })),
    tags: t.Array(t.String(), {
      minItems: 1,
      description:
        'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
    }),
    user_metadata: t.Optional(
      t.Object({}, { description: 'Custom metadata for this asset reference' }),
    ),
  }),
  checkAssetByHashParams: t.Object({
    hash: t.String({
      pattern: '^blake3:[a-f0-9]{64}$',
      example: 'blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678',
    }),
  }),
  pruneAssetsResponse200: t.Object({
    marked: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of assets marked as missing' }),
    ),
    status: t.Optional(
      t.String({
        description:
          '"completed", or "cancelled" when a cancel stopped the prune part way; the assets it marked before that stay marked',
      }),
    ),
  }),
  seedAssetsBody: t.Object({
    roots: t.Optional(
      t.Array(t.String(), { description: 'Root folder paths to scan (if omitted, scans all)' }),
    ),
  }),
  seedAssetsResponse200: t.Object({ status: t.Optional(t.String()) }),
  cancelAssetSeedResponse200: t.Object({ status: t.Optional(t.String()) }),
  getAssetSeedStatusResponse200: t.Object(
    {},
    { description: 'Scan progress details (files scanned, total, status, etc.)' },
  ),
  getAssetTagHistogramQuery: t.Object({
    include_tags: t.Optional(t.Array(t.String())),
    exclude_tags: t.Optional(t.Array(t.String())),
    tags_all: t.Optional(t.Array(t.String())),
    tags_any: t.Optional(t.Array(t.String())),
    tags_none: t.Optional(t.Array(t.String())),
    name_contains: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    include_public: t.Optional(t.Boolean({ default: true })),
  }),
  getDefaultWorkflowResponse200: t.Object({}),
  createDeployBundleBody: t.Object(
    {
      name: t.Optional(
        t.Union([
          t.String({ maxLength: 200, description: 'Optional label for the bundle.' }),
          t.Null(),
        ]),
      ),
      workflow: t.Optional(
        t.Union([
          t.Object({}, { description: 'The workflow open in ComfyUI, sent as is.' }),
          t.Null(),
        ]),
      ),
    },
    { description: 'A JSON object; `{}` is valid. Null members count as absent.' },
  ),
  createDeployBundleResponse200: t.Object({
    bundle_id: t.String({ format: 'uuid' }),
    expires_at: t.Date({
      description: 'When the bundle stops being readable (24 hours after creation).',
    }),
    url: t.String({
      format: 'uri',
      description:
        'The Create a Build wizard link that opens the bundle (/profile/builds/new?step=import&bundle=&workspace=&bundle_workspace=).',
    }),
    workspace_id: t.String({
      description: "The workspace the bundle belongs to (the credential's).",
    }),
  }),
  getDeploySummaryResponse200: t.Object({
    custom_nodes: t.Integer({
      maximum: 9007199254740991,
      description: 'Custom node packages found in the custom_nodes folders',
    }),
    models: t.Integer({
      maximum: 9007199254740991,
      description: 'Model files found across the model folders',
    }),
  }),
  getEmbeddingsResponse200: t.Array(t.String()),
  getModelFoldersResponse200: t.Array(ModelFolderSchema),
  getModelsInFolderParams: t.Object({ folder: t.String({ example: 'checkpoints' }) }),
  getModelsInFolderResponse200: t.Array(ModelFileSchema),
  getExtensionsResponse200: t.Array(t.String(), {
    description: 'URL paths (relative to web root) of available extension JS files',
  }),
  getFeaturesResponse200: t.Object({
    agent: t.Optional(
      t.Object(
        {
          reason: t.Optional(
            t.String({
              description:
                'Why the host failed or crashed. Present whenever set, in any state (including starting after a crash).',
            }),
          ),
          state: t.UnionEnum(['starting', 'ready', 'failed'], { default: undefined }),
        },
        {
          description:
            'Local ComfyUI only: lifecycle of the optional local agent host. Present only when the agent is enabled.',
        },
      ),
    ),
    deploy_to_cloud: t.Optional(
      t.Boolean({
        description:
          'Local ComfyUI only: whether the UI should offer Deploy to Cloud. True when the server is not --offline and this installation has ever had a prompt queued by a non-browser client (a persistent marker in the user directory). A discovery hint only: it grants nothing, and the /api/deploy/* routes do not check it. Not settable with --feature-flag.',
      }),
    ),
    free_tier_balance: t.Optional(
      t.Object(
        {
          allowance: t.Integer({
            maximum: 9007199254740991,
            description: 'Total free jobs granted for the current period',
          }),
          remaining: t.Integer({
            maximum: 9007199254740991,
            description: 'Free jobs remaining (allowance - used, floored at 0)',
          }),
          used: t.Integer({ maximum: 9007199254740991, description: 'Free jobs consumed so far' }),
        },
        {
          description:
            'Free-tier job allowance for an authenticated non-paid (FREE-tier) user in the rollout. Absent for paid users and unauthenticated requests. Synthesized from config before a grant row exists so a brand-new user still sees their full allowance.',
        },
      ),
    ),
    max_upload_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum upload size in bytes' }),
    ),
    server_boot_id: t.Optional(
      t.String({
        description:
          'Local ComfyUI only: a random id that is new on every server start. A client that reconnects and gets a different value knows the server restarted, so node definitions it loaded earlier may be stale. Not settable with --feature-flag.',
      }),
    ),
    supports_preview_metadata: t.Optional(
      t.Boolean({ description: 'Whether the server supports preview metadata' }),
    ),
  }),
  getMaskLayersQuery: t.Object({ filename: t.String({ example: 'abc123def456.png' }) }),
  getMaskLayersResponse200: t.Object({
    mask: t.Optional(t.Union([t.String({ description: 'Filename of the mask layer' }), t.Null()])),
    paint: t.Optional(
      t.Union([t.String({ description: 'Filename of the paint strokes layer' }), t.Null()]),
    ),
    painted: t.Optional(
      t.Union([t.String({ description: 'Filename of the painted image layer' }), t.Null()]),
    ),
    painted_masked: t.Optional(
      t.Union([t.String({ description: 'Filename of the final composite layer' }), t.Null()]),
    ),
  }),
  freeMemoryBody: t.Object({
    free_memory: t.Optional(
      t.Boolean({ description: 'Run garbage collection and free cached memory' }),
    ),
    unload_models: t.Optional(t.Boolean({ description: 'Unload all models from VRAM/RAM' })),
  }),
  getGlobalSubgraphsResponse200: t.Record(t.String(), GlobalSubgraphInfoSchema),
  getGlobalSubgraphParams: t.Object({ id: t.String() }),
  getHistoryQuery: t.Object({
    max_items: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  getHistoryForPromptParams: t.Object({ prompt_id: t.String() }),
  getI18nResponse200: t.Object(
    {},
    { description: 'Nested map of locale to translation key-value pairs' },
  ),
  getJobStatusParams: t.Object({ job_id: t.String({ format: 'uuid' }) }),
  listJobsQuery: t.Object({
    status: t.Optional(t.String()),
    workflow_id: t.Optional(t.String()),
    output_type: t.Optional(t.UnionEnum(['image', 'video', 'audio', '3d'], { default: undefined })),
    sort_by: t.Optional(t.UnionEnum(['create_time', 'execution_time'], { default: 'create_time' })),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    after: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
  }),
  getJobDetailParams: t.Object({ job_id: t.String({ format: 'uuid' }) }),
  getJobDetailQuery: t.Object({
    short_link: t.Optional(
      t.UnionEnum(['ephemeral_tool_chain', 'default'], { default: undefined }),
    ),
  }),
  getJobAssetsParams: t.Object({ job_id: t.String({ format: 'uuid' }) }),
  getJobAssetsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 20 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  cancelJobParams: t.Object({ job_id: t.String({ format: 'uuid' }) }),
  getNodeReplacementsResponse200: t.Object({}),
  getNodeInfoResponse200: t.Record(t.String(), NodeInfoSchema),
  getAllSettingsResponse200: t.Object({}, { description: 'User settings as key-value pairs' }),
  updateMultipleSettingsBody: t.Object(
    {},
    { description: 'Settings to update as key-value pairs' },
  ),
  updateMultipleSettingsResponse200: t.Object({}, { description: 'Updated user settings' }),
  getSettingByIdParams: t.Object({ id: t.String() }),
  getSettingByIdResponse200: t.Object(
    { value: t.Optional(t.Unknown()) },
    { description: 'Setting value response' },
  ),
  updateSettingByIdParams: t.Object({ id: t.String() }),
  updateSettingByIdBody: t.Unknown(),
  updateSettingByIdResponse200: t.Object(
    { value: t.Optional(t.Unknown()) },
    { description: 'Updated setting value response' },
  ),
  listTagsQuery: t.Object({
    prefix: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    order: t.Optional(t.UnionEnum(['count_desc', 'name_asc'], { default: 'count_desc' })),
    include_zero: t.Optional(t.Boolean({ default: false })),
    include_public: t.Optional(t.Boolean({ default: true })),
  }),
  listTasksQuery: t.Object({
    task_name: t.Optional(t.String()),
    idempotency_key: t.Optional(t.String()),
    status: t.Optional(t.String()),
    created_after: t.Optional(t.Date()),
    created_before: t.Optional(t.Date()),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
  }),
  getTaskParams: t.Object({ task_id: t.String({ format: 'uuid' }) }),
  uploadImageBody: t.Form({
    image: t.File({ description: 'The image file to upload' }),
    overwrite: t.Optional(
      t.String({ description: 'Whether to overwrite existing file (true/false)' }),
    ),
    subfolder: t.Optional(t.String({ description: 'Optional subfolder path' })),
    type: t.Optional(t.String({ description: 'Upload type (defaults to "output")' })),
  }),
  uploadImageResponse200: t.Object({
    name: t.Optional(t.String({ description: 'Filename of the uploaded image' })),
    subfolder: t.Optional(t.String({ description: 'Subfolder path where image was saved' })),
    type: t.Optional(t.String({ description: 'Type of upload (e.g., "output")' })),
  }),
  uploadMaskBody: t.Form({
    image: t.File({ description: 'The mask image file to upload' }),
    original_ref: t.String({
      description: 'JSON string containing reference to the original image',
    }),
  }),
  uploadMaskResponse200: t.Object({
    name: t.Optional(t.String({ description: 'Filename of the uploaded mask' })),
    subfolder: t.Optional(t.String({ description: 'Subfolder path where mask was saved' })),
    type: t.Optional(t.String({ description: 'Type of upload (e.g., "output")' })),
  }),
  getUserdataQuery: t.Object({
    dir: t.Optional(t.String()),
    recurse: t.Optional(t.Boolean({ default: false })),
    split: t.Optional(t.Boolean({ default: false })),
    full_info: t.Optional(t.Boolean({ default: false })),
  }),
  getUserdataFileParams: t.Object({ file: t.String() }),
  postUserdataFileParams: t.Object({ file: t.String() }),
  postUserdataFileQuery: t.Object({
    overwrite: t.Optional(t.UnionEnum(['true', 'false'], { default: 'true' })),
    full_info: t.Optional(t.UnionEnum(['true', 'false'], { default: 'false' })),
  }),
  postUserdataFileBody: t.Uint8Array(),
  deleteUserdataFileParams: t.Object({ file: t.String() }),
  moveUserdataFileParams: t.Object({ file: t.String(), dest: t.String() }),
  moveUserdataFileQuery: t.Object({
    overwrite: t.Optional(t.UnionEnum(['true', 'false'], { default: 'true' })),
  }),
  getUserdataFilePublishParams: t.Object({ file: t.String() }),
  postUserdataFilePublishParams: t.Object({ file: t.String() }),
  getUsersInfoResponse200: t.Object({
    migrated: t.Boolean({
      description: 'Whether user data has been migrated (always true in cloud)',
    }),
    storage: t.String({ description: 'Where user data is stored (always "server" in cloud)' }),
  }),
  getVhsQueryVideoQuery: t.Object({ filename: t.String() }),
  getVhsQueryVideoResponse200: t.Object({
    source: t.Object(
      {
        duration: t.Number({ description: 'Duration in seconds' }),
        fps: t.Number({ description: 'Frames per second' }),
        frames: t.Integer({ maximum: 9007199254740991, description: 'Total frame count' }),
        size: t.Array(t.Integer({ maximum: 9007199254740991 }), {
          minItems: 2,
          maxItems: 2,
          description: '[width, height] in pixels',
        }),
      },
      { description: 'Source video metadata' },
    ),
  }),
  viewFileQuery: t.Object({
    filename: t.String({ example: 'ComfyUI_00004_.png' }),
    subfolder: t.Optional(t.String({ example: 'tests/foo/bar' })),
    type: t.Optional(t.String({ example: 'output' })),
    fullpath: t.Optional(t.String()),
    format: t.Optional(t.String()),
    frame_rate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    workflow: t.Optional(t.String()),
    timestamp: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1234567890 })),
    channel: t.Optional(t.String({ example: 'rgb' })),
    res: t.Optional(t.Integer({ minimum: 64, maximum: 1024, example: 256 })),
  }),
  getWorkflowTemplatesResponse200: t.Object(
    {},
    { description: 'Empty object for workflow templates' },
  ),
  listWorkflowsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    name: t.Optional(t.String()),
    default_view: t.Optional(t.UnionEnum(['workflow', 'app'], { default: undefined })),
    sort: t.Optional(
      t.UnionEnum(['create_time', 'update_time', 'name'], { default: 'create_time' }),
    ),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getWorkflowParams: t.Object({ workflow_id: t.String() }),
  deleteWorkflowParams: t.Object({ workflow_id: t.String() }),
  updateWorkflowParams: t.Object({ workflow_id: t.String() }),
  getWorkflowContentParams: t.Object({ workflow_id: t.String() }),
  forkWorkflowParams: t.Object({ workflow_id: t.String() }),
  createWorkflowVersionParams: t.Object({ workflow_id: t.String() }),
  getPublishedWorkflowParams: t.Object({ share_id: t.String() }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
