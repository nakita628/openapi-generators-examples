import { Elysia, t } from 'elysia'
import {
  AssetSchema,
  AssetCreatedSchema,
  AssetInfoSchema,
  AssetTagHistogramResponseSchema,
  AssetUpdatedSchema,
  ChurnkeyAuthResponseSchema,
  CreateWorkflowRequestSchema,
  CreateWorkflowVersionRequestSchema,
  DeployToCloudErrorSchema,
  ErrorResponseSchema,
  ExecutionErrorSchema,
  FeedbackRequestSchema,
  FeedbackResponseSchema,
  ForkWorkflowRequestSchema,
  GetUserDataResponseFullSchema,
  GetUserDataResponseFullFileSchema,
  GlobalSubgraphDataSchema,
  GlobalSubgraphInfoSchema,
  HistoryDetailEntrySchema,
  HistoryDetailResponseSchema,
  HistoryEntrySchema,
  HistoryManageRequestSchema,
  HistoryResponseSchema,
  JobAssetsResponseSchema,
  JobCancelResponseSchema,
  JobDetailResponseSchema,
  JobEntrySchema,
  JobOutputAssetSchema,
  JobStatusResponseSchema,
  JobsCancelRequestSchema,
  JobsCancelResponseSchema,
  JobsListResponseSchema,
  ListAssetsResponseSchema,
  ListTagsResponseSchema,
  ModelFileSchema,
  ModelFolderSchema,
  NodeInfoSchema,
  PaginationInfoSchema,
  PromptErrorResponseSchema,
  PromptInfoSchema,
  PromptRequestSchema,
  PromptResponseSchema,
  PublishWorkflowAssetsRequestSchema,
  PublishedWorkflowDetailSchema,
  QueueInfoSchema,
  QueueManageRequestSchema,
  QueueManageResponseSchema,
  SystemStatsResponseSchema,
  TagInfoSchema,
  TagsModificationResponseSchema,
  TaskEntrySchema,
  TaskResponseSchema,
  TasksListResponseSchema,
  UpdateWorkflowRequestSchema,
  UserDataResponseFullSchema,
  UserResponseSchema,
  WorkflowForkedFromSchema,
  WorkflowListResponseSchema,
  WorkflowPublishInfoSchema,
  WorkflowResponseSchema,
  WorkflowVersionContentResponseSchema,
  WorkflowVersionResponseSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Asset: AssetSchema,
    AssetCreated: AssetCreatedSchema,
    AssetInfo: AssetInfoSchema,
    AssetTagHistogramResponse: AssetTagHistogramResponseSchema,
    AssetUpdated: AssetUpdatedSchema,
    ChurnkeyAuthResponse: ChurnkeyAuthResponseSchema,
    CreateWorkflowRequest: CreateWorkflowRequestSchema,
    CreateWorkflowVersionRequest: CreateWorkflowVersionRequestSchema,
    DeployToCloudError: DeployToCloudErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    ExecutionError: ExecutionErrorSchema,
    FeedbackRequest: FeedbackRequestSchema,
    FeedbackResponse: FeedbackResponseSchema,
    ForkWorkflowRequest: ForkWorkflowRequestSchema,
    GetUserDataResponseFull: GetUserDataResponseFullSchema,
    GetUserDataResponseFullFile: GetUserDataResponseFullFileSchema,
    GlobalSubgraphData: GlobalSubgraphDataSchema,
    GlobalSubgraphInfo: GlobalSubgraphInfoSchema,
    HistoryDetailEntry: HistoryDetailEntrySchema,
    HistoryDetailResponse: HistoryDetailResponseSchema,
    HistoryEntry: HistoryEntrySchema,
    HistoryManageRequest: HistoryManageRequestSchema,
    HistoryResponse: HistoryResponseSchema,
    JobAssetsResponse: JobAssetsResponseSchema,
    JobCancelResponse: JobCancelResponseSchema,
    JobDetailResponse: JobDetailResponseSchema,
    JobEntry: JobEntrySchema,
    JobOutputAsset: JobOutputAssetSchema,
    JobStatusResponse: JobStatusResponseSchema,
    JobsCancelRequest: JobsCancelRequestSchema,
    JobsCancelResponse: JobsCancelResponseSchema,
    JobsListResponse: JobsListResponseSchema,
    ListAssetsResponse: ListAssetsResponseSchema,
    ListTagsResponse: ListTagsResponseSchema,
    ModelFile: ModelFileSchema,
    ModelFolder: ModelFolderSchema,
    NodeInfo: NodeInfoSchema,
    PaginationInfo: PaginationInfoSchema,
    PromptErrorResponse: PromptErrorResponseSchema,
    PromptInfo: PromptInfoSchema,
    PromptRequest: PromptRequestSchema,
    PromptResponse: PromptResponseSchema,
    PublishWorkflowAssetsRequest: PublishWorkflowAssetsRequestSchema,
    PublishedWorkflowDetail: PublishedWorkflowDetailSchema,
    QueueInfo: QueueInfoSchema,
    QueueManageRequest: QueueManageRequestSchema,
    QueueManageResponse: QueueManageResponseSchema,
    SystemStatsResponse: SystemStatsResponseSchema,
    TagInfo: TagInfoSchema,
    TagsModificationResponse: TagsModificationResponseSchema,
    TaskEntry: TaskEntrySchema,
    TaskResponse: TaskResponseSchema,
    TasksListResponse: TasksListResponseSchema,
    UpdateWorkflowRequest: UpdateWorkflowRequestSchema,
    UserDataResponseFull: UserDataResponseFullSchema,
    UserResponse: UserResponseSchema,
    WorkflowForkedFrom: WorkflowForkedFromSchema,
    WorkflowListResponse: WorkflowListResponseSchema,
    WorkflowPublishInfo: WorkflowPublishInfoSchema,
    WorkflowResponse: WorkflowResponseSchema,
    WorkflowVersionContentResponse: WorkflowVersionContentResponseSchema,
    WorkflowVersionResponse: WorkflowVersionResponseSchema,
  })
  .get('/api/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listAssetsQuery,
    response: {
      200: 'ListAssetsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'List user assets',
      description:
        'Retrieves a paginated list of assets belonging to the authenticated user.\nSupports filtering by tags, name, metadata, and sorting options.\n',
      operationId: 'listAssets',
    },
  })
  .post('/api/assets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createAssetBody,
    response: {
      200: 'AssetCreated',
      201: 'AssetCreated',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      413: 'ErrorResponse',
      415: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Create a new asset',
      description:
        'Creates a new asset from a direct file upload (multipart/form-data) with associated metadata.\n\nIf an asset with the same hash already exists, returns the existing asset.\n',
      operationId: 'createAsset',
    },
  })
  .get('/api/assets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAssetByIdParams,
    response: { 200: 'Asset', 401: 'ErrorResponse', 404: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['file'],
      summary: 'Get asset details',
      description: 'Retrieves detailed information about a specific asset',
      operationId: 'getAssetById',
    },
  })
  .put('/api/assets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAssetParams,
    body: ApiModel.updateAssetBody,
    response: {
      200: 'AssetUpdated',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Update asset metadata',
      description:
        "Updates an asset's metadata. At least one field must be provided.\nOnly name, mime_type, preview_id, and user_metadata can be updated.\nFor tag management, use POST (add) and DELETE (remove) /api/assets/{id}/tags.\n",
      operationId: 'updateAsset',
    },
  })
  .delete('/api/assets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAssetParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Delete asset',
      description: 'Deletes the asset record.',
      operationId: 'deleteAsset',
    },
  })
  .get('/api/assets/:id/content', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAssetContentParams,
    query: ApiModel.getAssetContentQuery,
    response: { 200: t.Void(), 302: t.Void(), 404: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['file'],
      summary: 'Get asset content',
      description:
        'Returns the binary content of an asset by ID.\n\nThe contract is the same across runtimes — "GET this path and you\nreceive the asset\'s bytes" — but the mechanism differs:\n- **Local ComfyUI** streams the bytes directly (`200`,\n  `application/octet-stream`).\n- **Cloud** does not proxy large files; it responds `302` with a\n  `Location` redirect to a short-lived signed storage URL. Clients that\n  follow redirects (browsers, `fetch`/XHR, `<img>`/`<video>`) receive\n  the bytes transparently.\n\nPrefer this over the filename-addressed `/api/view` when you have an\nasset ID.\n',
      operationId: 'getAssetContent',
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, { CookieAuth: [] }],
    },
  })
  .post('/api/assets/:id/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addAssetTagsParams,
    body: ApiModel.addAssetTagsBody,
    response: {
      200: 'TagsModificationResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Add tags to asset',
      description: 'Adds one or more tags to an existing asset',
      operationId: 'addAssetTags',
    },
  })
  .delete('/api/assets/:id/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeAssetTagsParams,
    body: ApiModel.removeAssetTagsBody,
    response: {
      200: 'TagsModificationResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Remove tags from asset',
      description: 'Removes one or more tags from an existing asset',
      operationId: 'removeAssetTags',
    },
  })
  .post('/api/assets/from-hash', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createAssetFromHashBody,
    response: {
      200: 'AssetCreated',
      201: 'AssetCreated',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Create asset reference from existing hash',
      description:
        "Creates a new asset reference using an existing asset's hash.\nThis avoids re-uploading the file content when the asset already exists in storage.\nThe user can provide their own metadata and tags for the reference.\n",
      operationId: 'createAssetFromHash',
    },
  })
  .head('/api/assets/hash/:hash', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.checkAssetByHashParams,
    response: {
      200: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: t.Void(),
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Check if asset exists by hash',
      description:
        "Checks if an asset exists in the system by its blake3 hash.\nReturns 200 if the asset exists, 404 if it doesn't.\n",
      operationId: 'checkAssetByHash',
    },
  })
  .post('/api/assets/prune', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.pruneAssetsResponse200 },
    detail: {
      tags: [],
      summary: 'Mark assets whose backing files no longer exist on disk',
      description:
        'Starts a background job that removes asset entries whose underlying content no longer exists on disk.',
      operationId: 'pruneAssets',
    },
  })
  .post('/api/assets/seed', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.seedAssetsBody,
    response: { 200: ApiModel.seedAssetsResponse200 },
    detail: {
      tags: [],
      summary: 'Trigger asset scan/seed from filesystem',
      description:
        'Starts a background job that scans configured directories and registers assets not yet in the asset database.',
      operationId: 'seedAssets',
    },
  })
  .post('/api/assets/seed/cancel', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.cancelAssetSeedResponse200 },
    detail: {
      tags: [],
      summary: 'Cancel an in-progress asset scan',
      description: 'Requests cancellation of the currently-running asset seed job.',
      operationId: 'cancelAssetSeed',
    },
  })
  .get('/api/assets/seed/status', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getAssetSeedStatusResponse200 },
    detail: {
      tags: [],
      summary: 'Get asset scan progress',
      description: 'Returns progress/status of the most recent asset seed job.',
      operationId: 'getAssetSeedStatus',
    },
  })
  .get('/api/assets/tags/refine', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAssetTagHistogramQuery,
    response: {
      200: 'AssetTagHistogramResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Get tag histogram for filtered assets',
      description:
        'Returns a histogram of tags appearing on assets matching the given filters.\nUseful for refining asset searches by showing available tags and their counts.\nOnly returns tags with non-zero counts (tags that exist on matching assets).\n',
      operationId: 'getAssetTagHistogram',
    },
  })
  .get('/api/billing/churnkey/auth', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ChurnkeyAuthResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
      503: 'ErrorResponse',
    },
    detail: {
      tags: ['billing'],
      summary: 'Get Churnkey HMAC auth credentials',
      description:
        'Returns the Stripe customer identifier and a server-signed\nHMAC-SHA256 of the customer ID, used to launch the Churnkey-hosted\ncancellation flow embed.\n',
      operationId: 'getChurnkeyAuth',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/api/default_workflow', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getDefaultWorkflowResponse200 },
    detail: {
      tags: ['workflow'],
      summary: 'Get the default workflow',
      description: 'Returns the workflow the frontend loads when no other workflow is open.',
      operationId: 'getDefaultWorkflow',
    },
  })
  .post('/api/deploy/bundle', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createDeployBundleBody,
    response: {
      200: ApiModel.createDeployBundleResponse200,
      400: 'DeployToCloudError',
      401: 'DeployToCloudError',
      403: 'DeployToCloudError',
      413: 'DeployToCloudError',
      429: 'DeployToCloudError',
      502: 'DeployToCloudError',
      503: 'DeployToCloudError',
    },
    detail: {
      tags: [],
      summary: 'Upload this installation to Cloud as an import bundle',
      description:
        "On explicit user action, collects this installation's snapshot (comfyui-desktop-2-snapshot) and installed model list, sends them with the optional workflow and name to comfy-builder's POST /v1/import-bundles, and returns the Create a Build wizard link that opens it. The caller's credential is forwarded verbatim and never stored; exactly one of a Bearer Authorization header or an X-API-Key header must be sent. Never available under --offline.",
      operationId: 'createDeployBundle',
      security: [{ BearerAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/api/deploy/summary', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getDeploySummaryResponse200, 403: 'DeployToCloudError' },
    detail: {
      tags: [],
      summary: 'Count what a Deploy to Cloud bundle would carry',
      description:
        'Counts the custom nodes and model files this local installation would send in an import bundle, so the UI can describe the upload before the user confirms it. Local reads only; makes no network request.',
      operationId: 'getDeploySummary',
    },
  })
  .get('/api/embeddings', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getEmbeddingsResponse200 },
    detail: {
      tags: [],
      summary: 'List available embedding names',
      description: 'Returns the list of text-encoder embeddings available on disk.',
      operationId: 'getEmbeddings',
    },
  })
  .get('/api/experiment/models', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getModelFoldersResponse200, 500: 'ErrorResponse' },
    detail: {
      tags: ['file'],
      summary: 'Get available model folders',
      description:
        "Returns a list of model folders available in the system.\nThis is an experimental endpoint that replaces the legacy /models endpoint.\nEach folder's name is the identifier to pass to /api/experiment/models/{folder}.\nThe folder vocabulary is resolved per request from the caller's identity: where the\nmodel_type migration is active for that caller the names are model_type folder_names\n(e.g. `ultralytics_bbox`), and a folder with no folder_name mapping is returned by its\ndirectory path. An authenticated response can therefore differ from an anonymous one.\n",
      operationId: 'getModelFolders',
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, {}],
    },
  })
  .get('/api/experiment/models/:folder', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getModelsInFolderParams,
    response: {
      200: ApiModel.getModelsInFolderResponse200,
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Get models in a specific folder',
      description:
        "Returns a list of models available in the specified folder.\nThis is an experimental endpoint that provides enhanced model information.\nAccepted folder identifiers are those returned by /api/experiment/models for the same\ncaller. That vocabulary is request-scoped, so list folders and fetch a folder's models\nwith the same credentials — a name obtained anonymously may not resolve when\nauthenticated, and vice versa.\n",
      operationId: 'getModelsInFolder',
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, {}],
    },
  })
  .get('/api/extensions', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getExtensionsResponse200 },
    detail: {
      tags: ['node'],
      summary: 'List custom node JS extensions',
      description:
        'Returns the list of custom node web extension JS files available for\nloading by the ComfyUI frontend. Paths are relative to the web root\n(e.g. `/extensions/VHS.core.js`).\n',
      operationId: 'getExtensions',
    },
  })
  .get('/api/features', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getFeaturesResponse200 },
    detail: {
      tags: ['node'],
      summary: 'Get server feature flags',
      description: "Returns the server's feature capabilities",
      operationId: 'getFeatures',
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, { CookieAuth: [] }, {}],
    },
  })
  .post('/api/feedback', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeedbackRequest',
    response: {
      201: 'FeedbackResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['feedback'],
      summary: 'Submit user feedback',
      description: 'Submit feedback about the ComfyUI service',
      operationId: 'submitFeedback',
    },
  })
  .get('/api/files/mask-layers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMaskLayersQuery,
    response: { 200: ApiModel.getMaskLayersResponse200, 404: 'ErrorResponse' },
    detail: {
      tags: ['file'],
      summary: 'Get related mask layer files',
      description:
        'Given a mask file (any of the 4 layers), returns all related mask layer files.\nThis is used by the mask editor to load the paint, mask, and painted layers\nwhen reopening a previously edited mask.\n',
      operationId: 'getMaskLayers',
    },
  })
  .post('/api/free', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.freeMemoryBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Free GPU memory and/or unload models',
      description: 'Frees GPU memory by unloading models and/or freeing the resident model cache.',
      operationId: 'freeMemory',
    },
  })
  .get('/api/global_subgraphs', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getGlobalSubgraphsResponse200, 500: 'ErrorResponse' },
    detail: {
      tags: ['workflow'],
      summary: 'Get available subgraph blueprints',
      description:
        'Returns a list of globally available subgraph blueprints.\nThese are pre-built workflow components that can be used as nodes.\nThe data field contains a promise that resolves to the full subgraph JSON.\n',
      operationId: 'getGlobalSubgraphs',
    },
  })
  .get('/api/global_subgraphs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGlobalSubgraphParams,
    response: { 200: 'GlobalSubgraphData', 404: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['workflow'],
      summary: 'Get a specific subgraph blueprint',
      description: 'Returns the full data for a specific subgraph blueprint by ID',
      operationId: 'getGlobalSubgraph',
    },
  })
  .post('/api/history', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HistoryManageRequest',
    response: { 200: t.Void(), 400: 'ErrorResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['workflow'],
      summary: 'Manage execution history',
      description:
        '**Deprecated.** Superseded by the job-management endpoints under\n`/api/jobs`. Planned for removal no earlier than a future major\nrelease; sunset timeline TBD.\n\nClear all history for the authenticated user or delete specific job IDs.\nSupports clearing all history or deleting specific job IDs.\n',
      operationId: 'manageHistory',
    },
  })
  .get('/api/history_v2', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getHistoryQuery,
    response: { 200: 'HistoryResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['workflow'],
      summary: 'Get execution history (v2)',
      description:
        '**Deprecated.** Superseded by `GET /api/jobs`, which returns the same\nexecution records in a paginated, filterable format. Planned for removal\nno earlier than a future major release; sunset timeline TBD.\n\nRetrieve execution history for the authenticated user with pagination support.\nReturns a lightweight history format with filtered prompt data (workflow removed from extra_pnginfo).\n',
      operationId: 'getHistory',
    },
  })
  .get('/api/history_v2/:prompt_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getHistoryForPromptParams,
    response: {
      200: 'HistoryDetailResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflow'],
      summary: 'Get history for specific prompt',
      description:
        '**Deprecated.** Superseded by `GET /api/jobs/{job_id}`, which returns\nthe same execution record. Planned for removal no earlier than a future\nmajor release; sunset timeline TBD.\n\nRetrieve detailed execution history for a specific prompt ID.\nReturns full history data including complete prompt information.\n',
      operationId: 'getHistoryForPrompt',
    },
  })
  .get('/api/i18n', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getI18nResponse200 },
    detail: {
      tags: [],
      summary: 'Get internationalisation translation strings',
      description: 'Returns translation file URLs contributed by custom nodes, keyed by locale.',
      operationId: 'getI18n',
    },
  })
  .post('/api/interrupt', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['queue'],
      summary: 'Interrupt the first active job',
      description:
        'Deprecated. Prefer the jobs-namespace cancel endpoints:\nPOST /api/jobs/{job_id}/cancel for a single job, or\nPOST /api/jobs/cancel to cancel jobs by ID.\n\nCancels the first active job for the authenticated user (the currently\nrunning job if there is one, otherwise the next pending job). Takes no\nbody and cannot target a specific job — use the jobs-namespace endpoints\nfor that.\n',
      operationId: 'interruptJob',
    },
  })
  .get('/api/job/:job_id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getJobStatusParams,
    response: {
      200: 'JobStatusResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['job'],
      summary: 'Get job status (deprecated)',
      description:
        '**Deprecated.** Superseded by `GET /api/jobs/{job_id}` (plural path).\nClients should migrate; the endpoint is retained for backward\ncompatibility but will be removed in a future release.\n',
      operationId: 'getJobStatus',
    },
  })
  .get('/api/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listJobsQuery,
    response: {
      200: 'JobsListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflow'],
      summary: 'List jobs with pagination and filtering',
      description:
        'Retrieve a paginated list of jobs for the authenticated user.\nReturns lightweight job data optimized for list views.\nWorkflow and full outputs are excluded to reduce payload size.\n',
      operationId: 'listJobs',
    },
  })
  .get('/api/jobs/:job_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getJobDetailParams,
    query: ApiModel.getJobDetailQuery,
    response: {
      200: 'JobDetailResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflow'],
      summary: 'Get full job details',
      description:
        'Retrieve complete details for a specific job including workflow and outputs.\nUsed for detail views, workflow re-execution, and debugging.\n',
      operationId: 'getJobDetail',
    },
  })
  .get('/api/jobs/:job_id/assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getJobAssetsParams,
    query: ApiModel.getJobAssetsQuery,
    response: {
      200: 'JobAssetsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflow'],
      summary: "List a job's output assets",
      description:
        "Retrieve a paginated list of the assets produced by a specific job,\nenriched with the per-output node context (`node_id`, `output_key`,\n`output_index`) correlated from the job's execution outputs by content\nhash. Unlike `GET /api/assets?job_ids={id}`, this endpoint is scoped to a\nsingle job and carries node-level placement, making it suited to job\noutput views rather than the general asset browser. Returns an empty\n`assets` array for jobs that produced no assets.\n",
      operationId: 'getJobAssets',
    },
  })
  .post('/api/jobs/:job_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cancelJobParams,
    response: {
      200: 'JobCancelResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflow'],
      summary: 'Cancel a job',
      description:
        'Cancel a specific job for the authenticated user.\n\nIdempotent: a job that is already in a terminal state (completed, failed,\ncancelled) or already cancelling is treated as a successful no-op and\nreturns 200. Only truly missing or cross-user jobs return 404.\n',
      operationId: 'cancelJob',
    },
  })
  .post('/api/jobs/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobsCancelRequest',
    response: {
      200: 'JobsCancelResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflow'],
      summary: 'Cancel multiple jobs',
      description:
        'Cancel one or more jobs for the authenticated user in a single request.\n\nState-agnostic: cancels both pending and running jobs (both transition to\nthe cancelled state via the same mechanism as the single-job endpoint).\n\nIdempotent per job: a job already in a terminal or cancelling state is a\nno-op and simply will not appear in the returned `cancelled` list.\n\nFail-fast on unknown IDs: if any provided job ID does not exist for this\nuser, the request returns 404 and no jobs are cancelled. This surfaces\nbad IDs to the caller rather than silently dropping them.\n\nThis is the canonical batch-cancel endpoint. The delete operation on\nPOST /api/queue is deprecated in favour of this.\n',
      operationId: 'cancelJobs',
    },
  })
  .get('/api/node_replacements', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getNodeReplacementsResponse200, 500: 'ErrorResponse' },
    detail: {
      tags: ['node'],
      summary: 'Get node replacement mappings',
      description:
        'Returns mappings of unsupported node class names to their cloud-installed replacements.\nUsed by the frontend to offer "Quick Fix" when a workflow contains missing nodes.\n',
      operationId: 'getNodeReplacements',
    },
  })
  .get('/api/object_info', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getNodeInfoResponse200 },
    detail: {
      tags: ['node'],
      summary: 'Get all node information',
      description: 'Returns information about all available nodes',
      operationId: 'getNodeInfo',
    },
  })
  .get('/api/prompt', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PromptInfo', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['workflow'],
      summary: 'Get information about current prompt execution',
      description: 'Returns information about the current prompt in the execution queue',
      operationId: 'getPromptInfo',
    },
  })
  .post('/api/prompt', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromptRequest',
    response: {
      200: 'PromptResponse',
      400: 'PromptErrorResponse',
      402: 'PromptErrorResponse',
      403: 'PromptErrorResponse',
      413: 'PromptErrorResponse',
      429: 'PromptErrorResponse',
      500: 'PromptErrorResponse',
      503: 'PromptErrorResponse',
    },
    detail: {
      tags: ['workflow'],
      summary: 'Submit a workflow for execution',
      description:
        'Submit a workflow to be executed by the backend.\nThe workflow is a JSON object describing the nodes and their connections.\n',
      operationId: 'executePrompt',
    },
  })
  .get('/api/queue', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'QueueInfo',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['queue'],
      summary: 'Get queue information',
      description: 'Returns information about running and pending items in the queue',
      operationId: 'getQueueInfo',
    },
  })
  .post('/api/queue', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QueueManageRequest',
    response: {
      200: 'QueueManageResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['queue'],
      summary: 'Manage queue operations',
      description:
        'Deprecated. Prefer the jobs-namespace cancel endpoints:\nPOST /api/jobs/cancel for cancelling jobs by ID, and\nPOST /api/jobs/{job_id}/cancel for a single job.\n\nCancel specific jobs by ID (the `delete` field) or clear all pending\njobs in the queue (the `clear` field). Despite the `delete` naming, this\ndoes not delete anything — listed jobs transition to the cancelled state,\nand `delete` cancels both pending and running jobs (not pending-only as\npreviously documented). Job-by-ID cancellation is superseded by\nPOST /api/jobs/cancel; `clear` has no jobs-namespace replacement yet.\n',
      operationId: 'manageQueue',
    },
  })
  .get('/api/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getAllSettingsResponse200, 401: 'ErrorResponse' },
    detail: {
      tags: ['settings'],
      summary: 'Get all user settings',
      description: 'Returns all settings for the authenticated user',
      operationId: 'getAllSettings',
    },
  })
  .post('/api/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updateMultipleSettingsBody,
    response: {
      200: ApiModel.updateMultipleSettingsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Update multiple settings',
      description: 'Update multiple settings (merge with existing)',
      operationId: 'updateMultipleSettings',
    },
  })
  .get('/api/settings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSettingByIdParams,
    response: {
      200: ApiModel.getSettingByIdResponse200,
      401: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Get a specific setting by id',
      description: 'Returns a specific setting value by its id',
      operationId: 'getSettingById',
    },
  })
  .post('/api/settings/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSettingByIdParams,
    body: ApiModel.updateSettingByIdBody,
    response: {
      200: ApiModel.updateSettingByIdResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Update a specific setting by id',
      description: 'Update a specific setting by its id',
      operationId: 'updateSettingById',
    },
  })
  .get('/api/system_stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemStatsResponse', 401: 'ErrorResponse' },
    detail: {
      tags: ['system'],
      summary: 'Get system statistics',
      description:
        'Returns system statistics including ComfyUI version, device info, and system resources',
      operationId: 'getSystemStats',
    },
  })
  .get('/api/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listTagsQuery,
    response: {
      200: 'ListTagsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'List all tags',
      description:
        'Retrieves a list of all tags used across assets.\nIncludes usage counts and filtering options.\n',
      operationId: 'listTags',
    },
  })
  .get('/api/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listTasksQuery,
    response: {
      200: 'TasksListResponse',
      401: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['task'],
      summary: 'List background tasks',
      description:
        'Retrieve a paginated list of background tasks for the authenticated user.\nSupports filtering by task type, status, and creation time.\n',
      operationId: 'listTasks',
    },
  })
  .get('/api/tasks/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTaskParams,
    response: {
      200: 'TaskResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['task'],
      summary: 'Get task details',
      description: 'Retrieve full details for a specific background task.\n',
      operationId: 'getTask',
    },
  })
  .post('/api/upload/image', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.uploadImageBody,
    response: {
      200: ApiModel.uploadImageResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Upload an image file',
      description:
        'Upload an image file to cloud storage.\n\nImage limits:\n  - Maximum file size: 50 MB\n  - Maximum width/height per edge: 16384 px\n  - Maximum total pixel count: 64 megapixels (67108864 pixels)\n\nUploads that exceed any of these limits are rejected with HTTP 400.\n',
      operationId: 'uploadImage',
    },
  })
  .post('/api/upload/mask', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.uploadMaskBody,
    response: {
      200: ApiModel.uploadMaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Upload a mask image',
      description:
        'Upload a mask image to be applied to an existing image.\n\nImage limits apply to both the uploaded mask and the referenced\noriginal image:\n  - Maximum file size: 50 MB\n  - Maximum width/height per edge: 16384 px\n  - Maximum total pixel count: 64 megapixels (67108864 pixels)\n\nUploads that exceed any of these limits are rejected with HTTP 400.\n',
      operationId: 'uploadMask',
    },
  })
  .get('/api/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserResponse', 401: 'ErrorResponse' },
    detail: {
      tags: ['user'],
      summary: 'Get current user information',
      description: 'Returns information about the currently authenticated user',
      operationId: 'getUser',
    },
  })
  .get('/api/userdata', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUserdataQuery,
    response: {
      200: 'GetUserDataResponseFull',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['user'],
      summary: 'List user data files',
      description:
        'Returns a list of user data files in the specified directory, optionally recursively and with full metadata.',
      operationId: 'getUserdata',
    },
  })
  .get('/api/userdata/:file', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUserdataFileParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['user'],
      summary: 'Get user data file',
      description: 'Returns the requested user data file if it exists.',
      operationId: 'getUserdataFile',
    },
  })
  .post('/api/userdata/:file', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postUserdataFileParams,
    query: ApiModel.postUserdataFileQuery,
    body: ApiModel.postUserdataFileBody,
    response: {
      200: 'UserDataResponseFull',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['user'],
      summary: 'Upload or update a user data file',
      description:
        "Upload a file to a user's data directory. Optional query parameters allow\ncontrol over overwrite behavior and response detail.\n",
      operationId: 'postUserdataFile',
    },
  })
  .delete('/api/userdata/:file', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserdataFileParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['user'],
      summary: 'Delete a user data file',
      description:
        "Delete a user data file from the database. The file parameter should be\nthe relative path within the user's data directory.\n",
      operationId: 'deleteUserdataFile',
    },
  })
  .post('/api/userdata/:file/move/:dest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.moveUserdataFileParams,
    query: ApiModel.moveUserdataFileQuery,
    response: {
      200: 'UserDataResponseFull',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['user'],
      summary: 'Move or rename a user data file',
      description:
        "Move or rename a file within a user's data directory, with options for\ncontrolling overwrite behavior and response format.\n",
      operationId: 'moveUserdataFile',
    },
  })
  .get('/api/userdata/:file/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUserdataFilePublishParams,
    response: {
      200: 'WorkflowPublishInfo',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflows'],
      summary: 'Get publish info for a workflow file',
      description:
        'Returns the publish status and share info for a workflow identified by its userdata path.',
      operationId: 'getUserdataFilePublish',
    },
  })
  .post('/api/userdata/:file/publish', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postUserdataFilePublishParams,
    body: 'PublishWorkflowAssetsRequest',
    response: {
      200: 'WorkflowPublishInfo',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflows'],
      summary: 'Publish a workflow file',
      description:
        'Creates a new published_workflow record from the latest version and snapshots the provided assets.',
      operationId: 'postUserdataFilePublish',
    },
  })
  .get('/api/users', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getUsersInfoResponse200, 401: 'ErrorResponse' },
    detail: {
      tags: ['user'],
      summary: 'ComfyUI userdata storage info',
      description:
        'ComfyUI legacy users endpoint. Returns information about how user\ndata is stored. In cloud this is always server-managed, so callers\nreceive a constant response indicating server-side storage.\n',
      operationId: 'getUsersInfo',
    },
  })
  .get('/api/vhs/queryvideo', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getVhsQueryVideoQuery,
    response: {
      200: ApiModel.getVhsQueryVideoResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'Query VHS video metadata',
      description:
        'VHS custom node endpoint that returns metadata about a video file\n(frame count, fps, resolution, duration). Currently returns default\nplaceholder values; real ffprobe integration is a follow-up.\n',
      operationId: 'getVhsQueryVideo',
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, { CookieAuth: [] }],
    },
  })
  .get('/api/view', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.viewFileQuery,
    response: {
      200: t.Void(),
      302: t.Void(),
      400: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['file'],
      summary: 'View a file',
      description:
        "Retrieve and view a file from the ComfyUI file system.\nThis endpoint is typically used to view generated images or other output files.\nCookie auth is allowed on this endpoint because it's used by img/video tags in browsers.\n",
      operationId: 'viewFile',
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, { CookieAuth: [] }],
    },
  })
  .get('/api/workflow_templates', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getWorkflowTemplatesResponse200 },
    detail: {
      tags: ['workflow'],
      summary: 'Get available workflow templates',
      description: 'Returns available workflow templates',
      operationId: 'getWorkflowTemplates',
    },
  })
  .get('/api/workflows', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listWorkflowsQuery,
    response: { 200: 'WorkflowListResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['workflows'],
      summary: 'List workflows',
      description:
        'Returns a paginated list of workflows for the authenticated user in the current workspace.',
      operationId: 'listWorkflows',
    },
  })
  .post('/api/workflows', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWorkflowRequest',
    response: {
      201: 'WorkflowResponse',
      401: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflows'],
      summary: 'Create a new workflow',
      description: 'Creates a new workflow with its first version.',
      operationId: 'createWorkflow',
    },
  })
  .get('/api/workflows/:workflow_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getWorkflowParams,
    response: {
      200: 'WorkflowResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflows'],
      summary: 'Get workflow',
      description: 'Retrieves workflow metadata by ID.',
      operationId: 'getWorkflow',
    },
  })
  .delete('/api/workflows/:workflow_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteWorkflowParams,
    response: { 204: t.Void(), 401: 'ErrorResponse', 404: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['workflows'],
      summary: 'Delete workflow',
      description: 'Soft-deletes a workflow.',
      operationId: 'deleteWorkflow',
    },
  })
  .patch('/api/workflows/:workflow_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateWorkflowParams,
    body: 'UpdateWorkflowRequest',
    response: {
      200: 'WorkflowResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflows'],
      summary: 'Update workflow metadata',
      description: 'Updates mutable workflow metadata (name, description, default_view).',
      operationId: 'updateWorkflow',
    },
  })
  .get('/api/workflows/:workflow_id/content', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getWorkflowContentParams,
    response: {
      200: 'WorkflowVersionContentResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflows'],
      summary: 'Get workflow content',
      description: 'Retrieves the latest version of a workflow and its JSON content.',
      operationId: 'getWorkflowContent',
    },
  })
  .post('/api/workflows/:workflow_id/fork', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.forkWorkflowParams,
    body: 'ForkWorkflowRequest',
    response: {
      201: 'WorkflowResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflows'],
      summary: 'Fork a workflow',
      description: 'Creates a new workflow by forking from an existing version.',
      operationId: 'forkWorkflow',
    },
  })
  .post('/api/workflows/:workflow_id/versions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createWorkflowVersionParams,
    body: 'CreateWorkflowVersionRequest',
    response: {
      201: 'WorkflowVersionResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflows'],
      summary: 'Create a new version',
      description:
        'Creates a new workflow version with updated workflow JSON. Uses optimistic concurrency via base_version.',
      operationId: 'createWorkflowVersion',
    },
  })
  .get('/api/workflows/published/:share_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPublishedWorkflowParams,
    response: {
      200: 'PublishedWorkflowDetail',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['workflows'],
      summary: 'Get a published workflow by share ID',
      description:
        "Returns the published workflow details including the status of each\npublished asset relative to the caller's library. Authentication is required.\n",
      operationId: 'getPublishedWorkflow',
    },
  })
