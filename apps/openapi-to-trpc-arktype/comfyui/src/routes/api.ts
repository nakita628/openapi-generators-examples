import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssetCreatedSchema,
  AssetSchema,
  AssetTagHistogramResponseSchema,
  AssetUpdatedSchema,
  ChurnkeyAuthResponseSchema,
  CreateWorkflowRequestSchema,
  FeedbackRequestSchema,
  FeedbackResponseSchema,
  GetUserDataResponseFullSchema,
  GlobalSubgraphDataSchema,
  GlobalSubgraphInfoSchema,
  HistoryDetailResponseSchema,
  HistoryManageRequestSchema,
  HistoryResponseSchema,
  JobAssetsResponseSchema,
  JobCancelResponseSchema,
  JobDetailResponseSchema,
  JobStatusResponseSchema,
  JobsCancelRequestSchema,
  JobsCancelResponseSchema,
  JobsListResponseSchema,
  ListAssetsResponseSchema,
  ListTagsResponseSchema,
  ModelFileSchema,
  ModelFolderSchema,
  NodeInfoSchema,
  PromptInfoSchema,
  PromptRequestSchema,
  PromptResponseSchema,
  PublishedWorkflowDetailSchema,
  QueueInfoSchema,
  QueueManageRequestSchema,
  QueueManageResponseSchema,
  SystemStatsResponseSchema,
  TagsModificationResponseSchema,
  TaskResponseSchema,
  TasksListResponseSchema,
  UserDataResponseFullSchema,
  UserResponseSchema,
  WorkflowListResponseSchema,
  WorkflowPublishInfoSchema,
  WorkflowResponseSchema,
  WorkflowVersionContentResponseSchema,
  WorkflowVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAssets: t.procedure
    .input(
      type({
        'include_tags?': 'string[]',
        'exclude_tags?': 'string[]',
        'tags_all?': 'string[]',
        'tags_any?': 'string[]',
        'tags_none?': 'string[]',
        'name_contains?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
        'sort?': "'name' | 'created_at' | 'updated_at' | 'size' | 'last_access_time'",
        'order?': "'asc' | 'desc'",
        'include_public?': 'boolean',
        'hash?': 'string',
        'after?': 'string',
      }),
    )
    .output(ListAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssets: t.procedure.output(AssetCreatedSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAssetsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAssetsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'mime_type?': type('string').describe('Updated MIME type of the asset'),
        'name?': type('string').describe('New display name for the asset'),
        'preview_id?': type('string.uuid').describe('Updated preview asset ID'),
        'user_metadata?': type('unknown').describe('Updated custom metadata'),
      }),
    )
    .output(AssetUpdatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAssetsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAssetsIdContent: t.procedure
    .input(type({ id: 'string', 'disposition?': "'inline' | 'attachment'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsIdTags: t.procedure
    .input(
      type({
        id: 'string.uuid',
        tags: type('string[]').and(type('unknown[] >= 1')).describe('Tags to add to the asset'),
      }),
    )
    .output(TagsModificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAssetsIdTags: t.procedure
    .input(
      type({
        id: 'string.uuid',
        tags: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe('Tags to remove from the asset'),
      }),
    )
    .output(TagsModificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsFromHash: t.procedure
    .input(
      type({
        hash: type('string')
          .and(/^blake3:[a-f0-9]{64}$/)
          .describe('Blake3 content hash of the existing asset (blake3: prefix)'),
        'mime_type?': type('string').describe(
          'MIME type of the asset (e.g., "image/png", "video/mp4")',
        ),
        'name?': type('string').describe('Display name for the asset reference (optional)'),
        tags: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
          ),
        'user_metadata?': type('unknown').describe('Custom metadata for this asset reference'),
      }),
    )
    .output(AssetCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headApiAssetsHashHash: t.procedure
    .input(type({ hash: type('string').and(/^blake3:[a-f0-9]{64}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsPrune: t.procedure
    .output(
      type({
        'marked?': type('number.integer').describe('Number of assets marked as missing'),
        'status?': type('string').describe(
          '"completed", or "cancelled" when a cancel stopped the prune part way; the assets it marked before that stay marked',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsSeed: t.procedure
    .input(
      type({
        'roots?': type('string[]').describe('Root folder paths to scan (if omitted, scans all)'),
      }),
    )
    .output(type({ 'status?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsSeedCancel: t.procedure.output(type({ 'status?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAssetsSeedStatus: t.procedure
    .output(type('unknown').describe('Scan progress details (files scanned, total, status, etc.)'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAssetsTagsRefine: t.procedure
    .input(
      type({
        'include_tags?': 'string[]',
        'exclude_tags?': 'string[]',
        'tags_all?': 'string[]',
        'tags_any?': 'string[]',
        'tags_none?': 'string[]',
        'name_contains?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'include_public?': 'boolean',
      }),
    )
    .output(AssetTagHistogramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingChurnkeyAuth: t.procedure.output(ChurnkeyAuthResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDefaultWorkflow: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDeployBundle: t.procedure
    .input(
      type({
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        )
          .or('null')
          .describe('Optional label for the bundle.'),
        'workflow?': type('unknown | null').describe('The workflow open in ComfyUI, sent as is.'),
      }).describe('A JSON object; `{}` is valid. Null members count as absent.'),
    )
    .output(
      type({
        bundle_id: 'string.uuid',
        expires_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the bundle stops being readable (24 hours after creation).'),
        url: type('string.url').describe(
          'The Create a Build wizard link that opens the bundle (/profile/builds/new?step=import&bundle=&workspace=&bundle_workspace=).',
        ),
        workspace_id: type('string').describe(
          "The workspace the bundle belongs to (the credential's).",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDeploySummary: t.procedure
    .output(
      type({
        custom_nodes: type('number.integer').describe(
          'Custom node packages found in the custom_nodes folders',
        ),
        models: type('number.integer').describe('Model files found across the model folders'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmbeddings: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiExperimentModels: t.procedure.output(type(ModelFolderSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiExperimentModelsFolder: t.procedure
    .input(type({ folder: 'string' }))
    .output(type(ModelFileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExtensions: t.procedure
    .output(
      type('string[]').describe('URL paths (relative to web root) of available extension JS files'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatures: t.procedure
    .output(
      type({
        'agent?': type({
          'reason?': type('string').describe(
            'Why the host failed or crashed. Present whenever set, in any state (including starting after a crash).',
          ),
          state: "'starting' | 'ready' | 'failed'",
        }).describe(
          'Local ComfyUI only: lifecycle of the optional local agent host. Present only when the agent is enabled.',
        ),
        'deploy_to_cloud?': type('boolean').describe(
          'Local ComfyUI only: whether the UI should offer Deploy to Cloud. True when the server is not --offline and this installation has ever had a prompt queued by a non-browser client (a persistent marker in the user directory). A discovery hint only: it grants nothing, and the /api/deploy/* routes do not check it. Not settable with --feature-flag.',
        ),
        'free_tier_balance?': type({
          allowance: type('number.integer').describe(
            'Total free jobs granted for the current period',
          ),
          remaining: type('number.integer').describe(
            'Free jobs remaining (allowance - used, floored at 0)',
          ),
          used: type('number.integer').describe('Free jobs consumed so far'),
        }).describe(
          'Free-tier job allowance for an authenticated non-paid (FREE-tier) user in the rollout. Absent for paid users and unauthenticated requests. Synthesized from config before a grant row exists so a brand-new user still sees their full allowance.',
        ),
        'max_upload_size?': type('number.integer').describe('Maximum upload size in bytes'),
        'server_boot_id?': type('string').describe(
          'Local ComfyUI only: a random id that is new on every server start. A client that reconnects and gets a different value knows the server restarted, so node definitions it loaded earlier may be stale. Not settable with --feature-flag.',
        ),
        'supports_preview_metadata?': type('boolean').describe(
          'Whether the server supports preview metadata',
        ),
        '+': 'delete',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFeedback: t.procedure
    .input(FeedbackRequestSchema)
    .output(FeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFilesMaskLayers: t.procedure
    .input(type({ filename: 'string' }))
    .output(
      type({
        'mask?': type('string | null').describe('Filename of the mask layer'),
        'paint?': type('string | null').describe('Filename of the paint strokes layer'),
        'painted?': type('string | null').describe('Filename of the painted image layer'),
        'painted_masked?': type('string | null').describe('Filename of the final composite layer'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFree: t.procedure
    .input(
      type({
        'free_memory?': type('boolean').describe('Run garbage collection and free cached memory'),
        'unload_models?': type('boolean').describe('Unload all models from VRAM/RAM'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlobalSubgraphs: t.procedure
    .output(type({ '[string]': GlobalSubgraphInfoSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlobalSubgraphsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GlobalSubgraphDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHistory: t.procedure.input(HistoryManageRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHistoryV2: t.procedure
    .input(type({ 'max_items?': 'number.integer', 'offset?': 'number.integer' }))
    .output(HistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHistoryV2PromptId: t.procedure
    .input(type({ prompt_id: 'string' }))
    .output(HistoryDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiI18n: t.procedure
    .output(type('unknown').describe('Nested map of locale to translation key-value pairs'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInterrupt: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiJobJobIdStatus: t.procedure
    .input(type({ job_id: 'string.uuid' }))
    .output(JobStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure
    .input(
      type({
        'status?': 'string',
        'workflow_id?': 'string',
        'output_type?': "'image' | 'video' | 'audio' | '3d'",
        'sort_by?': "'create_time' | 'execution_time'",
        'sort_order?': "'asc' | 'desc'",
        'after?': 'string',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(JobsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsJobId: t.procedure
    .input(type({ job_id: 'string.uuid', 'short_link?': "'ephemeral_tool_chain' | 'default'" }))
    .output(JobDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsJobIdAssets: t.procedure
    .input(
      type({
        job_id: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(JobAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsJobIdCancel: t.procedure
    .input(type({ job_id: 'string.uuid' }))
    .output(JobCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsCancel: t.procedure
    .input(JobsCancelRequestSchema)
    .output(JobsCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNodeReplacements: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiObjectInfo: t.procedure.output(type({ '[string]': NodeInfoSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPrompt: t.procedure.output(PromptInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPrompt: t.procedure
    .input(PromptRequestSchema)
    .output(PromptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQueue: t.procedure.output(QueueInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiQueue: t.procedure
    .input(QueueManageRequestSchema)
    .output(QueueManageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettings: t.procedure
    .output(type('unknown').describe('User settings as key-value pairs'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettings: t.procedure
    .input(type('unknown').describe('Settings to update as key-value pairs'))
    .output(type('unknown').describe('Updated user settings'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({ 'value?': type('unknown').describe('The setting value') }).describe(
        'Setting value response',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsId: t.procedure
    .input(type({ id: 'string', body: type('unknown').describe('New value for the setting') }))
    .output(
      type({ 'value?': type('unknown').describe('The updated setting value') }).describe(
        'Updated setting value response',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemStats: t.procedure.output(SystemStatsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTags: t.procedure
    .input(
      type({
        'prefix?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'order?': "'count_desc' | 'name_asc'",
        'include_zero?': 'boolean',
        'include_public?': 'boolean',
      }),
    )
    .output(ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
    .input(
      type({
        'task_name?': 'string',
        'idempotency_key?': 'string',
        'status?': 'string',
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sort_order?': "'asc' | 'desc'",
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(TasksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksTaskId: t.procedure
    .input(type({ task_id: 'string.uuid' }))
    .output(TaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadImage: t.procedure
    .output(
      type({
        'name?': type('string').describe('Filename of the uploaded image'),
        'subfolder?': type('string').describe('Subfolder path where image was saved'),
        'type?': type('string').describe('Type of upload (e.g., "output")'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadMask: t.procedure
    .output(
      type({
        'name?': type('string').describe('Filename of the uploaded mask'),
        'subfolder?': type('string').describe('Subfolder path where mask was saved'),
        'type?': type('string').describe('Type of upload (e.g., "output")'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUser: t.procedure.output(UserResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserdata: t.procedure
    .input(
      type({
        'dir?': 'string',
        'recurse?': 'boolean',
        'split?': 'boolean',
        'full_info?': 'boolean',
      }),
    )
    .output(GetUserDataResponseFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserdataFile: t.procedure.input(type({ file: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserdataFile: t.procedure
    .input(
      type({ file: 'string', 'overwrite?': "'true' | 'false'", 'full_info?': "'true' | 'false'" }),
    )
    .output(UserDataResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserdataFile: t.procedure.input(type({ file: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserdataFileMoveDest: t.procedure
    .input(type({ file: 'string', dest: 'string', 'overwrite?': "'true' | 'false'" }))
    .output(UserDataResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserdataFilePublish: t.procedure
    .input(type({ file: 'string' }))
    .output(WorkflowPublishInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserdataFilePublish: t.procedure
    .input(
      type({
        file: 'string',
        asset_ids: type('string[]').describe('IDs of assets (inputs and models) to snapshot.'),
      }),
    )
    .output(WorkflowPublishInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .output(
      type({
        migrated: type('boolean').describe(
          'Whether user data has been migrated (always true in cloud)',
        ),
        storage: type('string').describe('Where user data is stored (always "server" in cloud)'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVhsQueryvideo: t.procedure
    .input(type({ filename: 'string' }))
    .output(
      type({
        source: type({
          duration: type('number').describe('Duration in seconds'),
          fps: type('number').describe('Frames per second'),
          frames: type('number.integer').describe('Total frame count'),
          size: type('number.integer[]')
            .and(type('unknown[] == 2'))
            .describe('[width, height] in pixels'),
        }).describe('Source video metadata'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiView: t.procedure
    .input(
      type({
        filename: 'string',
        'subfolder?': 'string',
        'type?': 'string',
        'fullpath?': 'string',
        'format?': 'string',
        'frame_rate?': 'number.integer',
        'workflow?': 'string',
        'timestamp?': 'number.integer',
        'channel?': 'string',
        'res?': 'number.integer >= 64 & number.integer <= 1024',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowTemplates: t.procedure
    .output(type({}).describe('Empty object for workflow templates'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflows: t.procedure
    .input(
      type({
        'limit?': 'number.integer <= 100',
        'offset?': 'number.integer',
        'name?': 'string',
        'default_view?': "'workflow' | 'app'",
        'sort?': "'create_time' | 'update_time' | 'name'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(WorkflowListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorkflows: t.procedure
    .input(CreateWorkflowRequestSchema)
    .output(WorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowsWorkflowId: t.procedure
    .input(type({ workflow_id: 'string' }))
    .output(WorkflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWorkflowsWorkflowId: t.procedure.input(type({ workflow_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiWorkflowsWorkflowId: t.procedure
    .input(
      type({
        workflow_id: 'string',
        'default_view?': type("'workflow' | 'app'").describe('New default view mode'),
        'description?': type('string').describe('New description'),
        'name?': type('string').describe('New display name'),
      }),
    )
    .output(WorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowsWorkflowIdContent: t.procedure
    .input(type({ workflow_id: 'string' }))
    .output(WorkflowVersionContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorkflowsWorkflowIdFork: t.procedure
    .input(
      type({
        workflow_id: 'string',
        'name?': type('string').describe('Name for the forked workflow'),
        source_version: type('number.integer').describe('Version number to fork from'),
      }),
    )
    .output(WorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorkflowsWorkflowIdVersions: t.procedure
    .input(
      type({
        workflow_id: 'string',
        base_version: type('number.integer').describe(
          'The version number this change is based on (for optimistic concurrency)',
        ),
        workflow_json: type('unknown').describe('The updated ComfyUI workflow JSON'),
      }),
    )
    .output(WorkflowVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowsPublishedShareId: t.procedure
    .input(type({ share_id: 'string' }))
    .output(PublishedWorkflowDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
