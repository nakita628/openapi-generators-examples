import { Elysia, t } from 'elysia'
import {
  APIErrorSchema,
  AccessLevelNameSchema,
  ActionArtifactSchema,
  ActionArtifactsResponseSchema,
  ActionRunnerSchema,
  ActionRunnerLabelSchema,
  ActionRunnersResponseSchema,
  ActionTaskSchema,
  ActionTaskResponseSchema,
  ActionVariableSchema,
  ActionWorkflowSchema,
  ActionWorkflowJobSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowResponseSchema,
  ActionWorkflowRunSchema,
  ActionWorkflowRunsResponseSchema,
  ActionWorkflowStepSchema,
  ActivitySchema,
  AddCollaboratorOptionSchema,
  AddTimeOptionSchema,
  AddToMergeQueueOptionSchema,
  AnnotatedTagSchema,
  AnnotatedTagObjectSchema,
  ApplyDiffPatchFileOptionsSchema,
  AttachmentSchema,
  BranchSchema,
  BranchProtectionSchema,
  BranchProtectionMergeQueueSchema,
  BranchProtectionMergeQueueOptionSchema,
  ChangeFileOperationSchema,
  ChangeFilesOptionsSchema,
  ChangedFileSchema,
  CodeSearchResultItemSchema,
  CodeSearchResultsSchema,
  CodeSearchTextMatchSchema,
  CodeSearchTextMatchTermSchema,
  CombinedStatusSchema,
  CommentSchema,
  CommitSchema,
  CommitAffectedFilesSchema,
  CommitDateOptionsSchema,
  CommitMetaSchema,
  CommitStatsSchema,
  CommitStatusSchema,
  CommitStatusStateSchema,
  CommitUserSchema,
  CompareSchema,
  ContentsExtResponseSchema,
  ContentsResponseSchema,
  CreateActionWorkflowDispatchSchema,
  CreateBranchProtectionOptionSchema,
  CreateBranchRepoOptionSchema,
  CreateDeployKeyTokenOptionSchema,
  CreateFileOptionsSchema,
  CreateForkOptionSchema,
  CreateHookOptionSchema,
  CreateHookOptionConfigSchema,
  CreateIssueCommentOptionSchema,
  CreateIssueOptionSchema,
  CreateKeyOptionSchema,
  CreateLabelOptionSchema,
  CreateMilestoneOptionSchema,
  CreateOrUpdateSecretOptionSchema,
  CreateProjectColumnOptionSchema,
  CreateProjectOptionSchema,
  CreateProjectWorkflowOptionSchema,
  CreatePullRequestOptionSchema,
  CreatePullReviewCommentSchema,
  CreatePullReviewCommentReplyOptionsSchema,
  CreatePullReviewOptionsSchema,
  CreatePushMirrorOptionSchema,
  CreateReleaseOptionSchema,
  CreateStatusOptionSchema,
  CreateTagOptionSchema,
  CreateTagProtectionOptionSchema,
  CreateVariableOptionSchema,
  CreateWikiPageOptionsSchema,
  DeleteFileOptionsSchema,
  DeployKeySchema,
  DismissPullReviewOptionsSchema,
  EditActionRunnerOptionSchema,
  EditAttachmentOptionsSchema,
  EditBranchProtectionOptionSchema,
  EditDeadlineOptionSchema,
  EditGitHookOptionSchema,
  EditHookOptionSchema,
  EditIssueCommentOptionSchema,
  EditIssueOptionSchema,
  EditLabelOptionSchema,
  EditMilestoneOptionSchema,
  EditProjectColumnOptionSchema,
  EditProjectOptionSchema,
  EditProjectWorkflowOptionSchema,
  EditPullRequestOptionSchema,
  EditReactionOptionSchema,
  EditReleaseOptionSchema,
  EditRepoOptionSchema,
  EditTagProtectionOptionSchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  FileCommitResponseSchema,
  FileDeleteResponseSchema,
  FileLinksResponseSchema,
  FileResponseSchema,
  FilesResponseSchema,
  GenerateRepoOptionSchema,
  GetFilesOptionsSchema,
  GitBlobResponseSchema,
  GitEntrySchema,
  GitHookSchema,
  GitObjectSchema,
  GitTreeResponseSchema,
  HookSchema,
  HookDeliverySchema,
  HookDeliveryRequestSchema,
  HookDeliveryResponseSchema,
  IdentitySchema,
  InternalTrackerSchema,
  IssueSchema,
  IssueAssigneesOptionSchema,
  IssueConfigSchema,
  IssueConfigContactLinkSchema,
  IssueConfigValidationSchema,
  IssueDeadlineSchema,
  IssueFormFieldSchema,
  IssueLabelsOptionSchema,
  IssueMetaSchema,
  IssueTemplateSchema,
  IssueTemplateStringSliceSchema,
  LabelSchema,
  LockIssueOptionSchema,
  MakeLatestSchema,
  MergePullRequestOptionSchema,
  MergeQueueEntrySchema,
  MergeQueueGroupingStrategySchema,
  MergeQueueMergeMethodSchema,
  MergeUpstreamRequestSchema,
  MergeUpstreamResponseSchema,
  MigrateRepoOptionsSchema,
  MilestoneSchema,
  MoveProjectColumnsOptionSchema,
  MoveProjectIssueOptionSchema,
  NewIssuePinsAllowedSchema,
  NoteSchema,
  NotificationSubjectSchema,
  NotificationThreadSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  PRBranchInfoSchema,
  PayloadCommitSchema,
  PayloadCommitVerificationSchema,
  PayloadUserSchema,
  PermissionSchema,
  ProjectSchema,
  ProjectColumnSchema,
  ProjectWorkflowSchema,
  ProjectWorkflowActionsSchema,
  ProjectWorkflowFiltersSchema,
  PullRequestSchema,
  PullRequestAutoMergeSchema,
  PullRequestMetaSchema,
  PullRequestMinimalSchema,
  PullRequestMinimalHeadSchema,
  PullRequestMinimalHeadRepoSchema,
  PullReviewSchema,
  PullReviewCommentSchema,
  PullReviewRequestOptionsSchema,
  PushMirrorSchema,
  ReactionSchema,
  ReferenceSchema,
  ReleaseSchema,
  RenameBranchRepoOptionSchema,
  RepoCollaboratorPermissionSchema,
  RepoCommitSchema,
  RepoTopicOptionsSchema,
  RepoTransferSchema,
  RepoWritePermissionSchema,
  RepositorySchema,
  RepositoryMetaSchema,
  ReviewStateTypeSchema,
  RunDetailsSchema,
  SearchResultsSchema,
  SecretSchema,
  StateTypeSchema,
  SubmitPullReviewOptionsSchema,
  TagSchema,
  TagProtectionSchema,
  TeamSchema,
  TeamVisibilitySchema,
  TimelineCommentSchema,
  TopicNameSchema,
  TrackedTimeSchema,
  TransferRepoOptionSchema,
  UpdateBranchProtectionPrioriesSchema,
  UpdateBranchRepoOptionSchema,
  UpdateFileOptionsSchema,
  UpdatePullReviewOptionsSchema,
  UpdateRepoAvatarOptionSchema,
  UpdateVariableOptionSchema,
  UserSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
  WatchInfoSchema,
  WikiCommitSchema,
  WikiCommitListSchema,
  WikiPageSchema,
  WikiPageMetaDataSchema,
} from '../../components/schemas'
import { ReposModel } from './model'

export const repos = new Elysia()
  .model({
    APIError: APIErrorSchema,
    AccessLevelName: AccessLevelNameSchema,
    ActionArtifact: ActionArtifactSchema,
    ActionArtifactsResponse: ActionArtifactsResponseSchema,
    ActionRunner: ActionRunnerSchema,
    ActionRunnerLabel: ActionRunnerLabelSchema,
    ActionRunnersResponse: ActionRunnersResponseSchema,
    ActionTask: ActionTaskSchema,
    ActionTaskResponse: ActionTaskResponseSchema,
    ActionVariable: ActionVariableSchema,
    ActionWorkflow: ActionWorkflowSchema,
    ActionWorkflowJob: ActionWorkflowJobSchema,
    ActionWorkflowJobsResponse: ActionWorkflowJobsResponseSchema,
    ActionWorkflowResponse: ActionWorkflowResponseSchema,
    ActionWorkflowRun: ActionWorkflowRunSchema,
    ActionWorkflowRunsResponse: ActionWorkflowRunsResponseSchema,
    ActionWorkflowStep: ActionWorkflowStepSchema,
    Activity: ActivitySchema,
    AddCollaboratorOption: AddCollaboratorOptionSchema,
    AddTimeOption: AddTimeOptionSchema,
    AddToMergeQueueOption: AddToMergeQueueOptionSchema,
    AnnotatedTag: AnnotatedTagSchema,
    AnnotatedTagObject: AnnotatedTagObjectSchema,
    ApplyDiffPatchFileOptions: ApplyDiffPatchFileOptionsSchema,
    Attachment: AttachmentSchema,
    Branch: BranchSchema,
    BranchProtection: BranchProtectionSchema,
    BranchProtectionMergeQueue: BranchProtectionMergeQueueSchema,
    BranchProtectionMergeQueueOption: BranchProtectionMergeQueueOptionSchema,
    ChangeFileOperation: ChangeFileOperationSchema,
    ChangeFilesOptions: ChangeFilesOptionsSchema,
    ChangedFile: ChangedFileSchema,
    CodeSearchResultItem: CodeSearchResultItemSchema,
    CodeSearchResults: CodeSearchResultsSchema,
    CodeSearchTextMatch: CodeSearchTextMatchSchema,
    CodeSearchTextMatchTerm: CodeSearchTextMatchTermSchema,
    CombinedStatus: CombinedStatusSchema,
    Comment: CommentSchema,
    Commit: CommitSchema,
    CommitAffectedFiles: CommitAffectedFilesSchema,
    CommitDateOptions: CommitDateOptionsSchema,
    CommitMeta: CommitMetaSchema,
    CommitStats: CommitStatsSchema,
    CommitStatus: CommitStatusSchema,
    CommitStatusState: CommitStatusStateSchema,
    CommitUser: CommitUserSchema,
    Compare: CompareSchema,
    ContentsExtResponse: ContentsExtResponseSchema,
    ContentsResponse: ContentsResponseSchema,
    CreateActionWorkflowDispatch: CreateActionWorkflowDispatchSchema,
    CreateBranchProtectionOption: CreateBranchProtectionOptionSchema,
    CreateBranchRepoOption: CreateBranchRepoOptionSchema,
    CreateDeployKeyTokenOption: CreateDeployKeyTokenOptionSchema,
    CreateFileOptions: CreateFileOptionsSchema,
    CreateForkOption: CreateForkOptionSchema,
    CreateHookOption: CreateHookOptionSchema,
    CreateHookOptionConfig: CreateHookOptionConfigSchema,
    CreateIssueCommentOption: CreateIssueCommentOptionSchema,
    CreateIssueOption: CreateIssueOptionSchema,
    CreateKeyOption: CreateKeyOptionSchema,
    CreateLabelOption: CreateLabelOptionSchema,
    CreateMilestoneOption: CreateMilestoneOptionSchema,
    CreateOrUpdateSecretOption: CreateOrUpdateSecretOptionSchema,
    CreateProjectColumnOption: CreateProjectColumnOptionSchema,
    CreateProjectOption: CreateProjectOptionSchema,
    CreateProjectWorkflowOption: CreateProjectWorkflowOptionSchema,
    CreatePullRequestOption: CreatePullRequestOptionSchema,
    CreatePullReviewComment: CreatePullReviewCommentSchema,
    CreatePullReviewCommentReplyOptions: CreatePullReviewCommentReplyOptionsSchema,
    CreatePullReviewOptions: CreatePullReviewOptionsSchema,
    CreatePushMirrorOption: CreatePushMirrorOptionSchema,
    CreateReleaseOption: CreateReleaseOptionSchema,
    CreateStatusOption: CreateStatusOptionSchema,
    CreateTagOption: CreateTagOptionSchema,
    CreateTagProtectionOption: CreateTagProtectionOptionSchema,
    CreateVariableOption: CreateVariableOptionSchema,
    CreateWikiPageOptions: CreateWikiPageOptionsSchema,
    DeleteFileOptions: DeleteFileOptionsSchema,
    DeployKey: DeployKeySchema,
    DismissPullReviewOptions: DismissPullReviewOptionsSchema,
    EditActionRunnerOption: EditActionRunnerOptionSchema,
    EditAttachmentOptions: EditAttachmentOptionsSchema,
    EditBranchProtectionOption: EditBranchProtectionOptionSchema,
    EditDeadlineOption: EditDeadlineOptionSchema,
    EditGitHookOption: EditGitHookOptionSchema,
    EditHookOption: EditHookOptionSchema,
    EditIssueCommentOption: EditIssueCommentOptionSchema,
    EditIssueOption: EditIssueOptionSchema,
    EditLabelOption: EditLabelOptionSchema,
    EditMilestoneOption: EditMilestoneOptionSchema,
    EditProjectColumnOption: EditProjectColumnOptionSchema,
    EditProjectOption: EditProjectOptionSchema,
    EditProjectWorkflowOption: EditProjectWorkflowOptionSchema,
    EditPullRequestOption: EditPullRequestOptionSchema,
    EditReactionOption: EditReactionOptionSchema,
    EditReleaseOption: EditReleaseOptionSchema,
    EditRepoOption: EditRepoOptionSchema,
    EditTagProtectionOption: EditTagProtectionOptionSchema,
    ExternalTracker: ExternalTrackerSchema,
    ExternalWiki: ExternalWikiSchema,
    FileCommitResponse: FileCommitResponseSchema,
    FileDeleteResponse: FileDeleteResponseSchema,
    FileLinksResponse: FileLinksResponseSchema,
    FileResponse: FileResponseSchema,
    FilesResponse: FilesResponseSchema,
    GenerateRepoOption: GenerateRepoOptionSchema,
    GetFilesOptions: GetFilesOptionsSchema,
    GitBlobResponse: GitBlobResponseSchema,
    GitEntry: GitEntrySchema,
    GitHook: GitHookSchema,
    GitObject: GitObjectSchema,
    GitTreeResponse: GitTreeResponseSchema,
    Hook: HookSchema,
    HookDelivery: HookDeliverySchema,
    HookDeliveryRequest: HookDeliveryRequestSchema,
    HookDeliveryResponse: HookDeliveryResponseSchema,
    Identity: IdentitySchema,
    InternalTracker: InternalTrackerSchema,
    Issue: IssueSchema,
    IssueAssigneesOption: IssueAssigneesOptionSchema,
    IssueConfig: IssueConfigSchema,
    IssueConfigContactLink: IssueConfigContactLinkSchema,
    IssueConfigValidation: IssueConfigValidationSchema,
    IssueDeadline: IssueDeadlineSchema,
    IssueFormField: IssueFormFieldSchema,
    IssueLabelsOption: IssueLabelsOptionSchema,
    IssueMeta: IssueMetaSchema,
    IssueTemplate: IssueTemplateSchema,
    IssueTemplateStringSlice: IssueTemplateStringSliceSchema,
    Label: LabelSchema,
    LockIssueOption: LockIssueOptionSchema,
    MakeLatest: MakeLatestSchema,
    MergePullRequestOption: MergePullRequestOptionSchema,
    MergeQueueEntry: MergeQueueEntrySchema,
    MergeQueueGroupingStrategy: MergeQueueGroupingStrategySchema,
    MergeQueueMergeMethod: MergeQueueMergeMethodSchema,
    MergeUpstreamRequest: MergeUpstreamRequestSchema,
    MergeUpstreamResponse: MergeUpstreamResponseSchema,
    MigrateRepoOptions: MigrateRepoOptionsSchema,
    Milestone: MilestoneSchema,
    MoveProjectColumnsOption: MoveProjectColumnsOptionSchema,
    MoveProjectIssueOption: MoveProjectIssueOptionSchema,
    NewIssuePinsAllowed: NewIssuePinsAllowedSchema,
    Note: NoteSchema,
    NotificationSubject: NotificationSubjectSchema,
    NotificationThread: NotificationThreadSchema,
    ObjectFormatName: ObjectFormatNameSchema,
    Organization: OrganizationSchema,
    PRBranchInfo: PRBranchInfoSchema,
    PayloadCommit: PayloadCommitSchema,
    PayloadCommitVerification: PayloadCommitVerificationSchema,
    PayloadUser: PayloadUserSchema,
    Permission: PermissionSchema,
    Project: ProjectSchema,
    ProjectColumn: ProjectColumnSchema,
    ProjectWorkflow: ProjectWorkflowSchema,
    ProjectWorkflowActions: ProjectWorkflowActionsSchema,
    ProjectWorkflowFilters: ProjectWorkflowFiltersSchema,
    PullRequest: PullRequestSchema,
    PullRequestAutoMerge: PullRequestAutoMergeSchema,
    PullRequestMeta: PullRequestMetaSchema,
    PullRequestMinimal: PullRequestMinimalSchema,
    PullRequestMinimalHead: PullRequestMinimalHeadSchema,
    PullRequestMinimalHeadRepo: PullRequestMinimalHeadRepoSchema,
    PullReview: PullReviewSchema,
    PullReviewComment: PullReviewCommentSchema,
    PullReviewRequestOptions: PullReviewRequestOptionsSchema,
    PushMirror: PushMirrorSchema,
    Reaction: ReactionSchema,
    Reference: ReferenceSchema,
    Release: ReleaseSchema,
    RenameBranchRepoOption: RenameBranchRepoOptionSchema,
    RepoCollaboratorPermission: RepoCollaboratorPermissionSchema,
    RepoCommit: RepoCommitSchema,
    RepoTopicOptions: RepoTopicOptionsSchema,
    RepoTransfer: RepoTransferSchema,
    RepoWritePermission: RepoWritePermissionSchema,
    Repository: RepositorySchema,
    RepositoryMeta: RepositoryMetaSchema,
    ReviewStateType: ReviewStateTypeSchema,
    RunDetails: RunDetailsSchema,
    SearchResults: SearchResultsSchema,
    Secret: SecretSchema,
    StateType: StateTypeSchema,
    SubmitPullReviewOptions: SubmitPullReviewOptionsSchema,
    Tag: TagSchema,
    TagProtection: TagProtectionSchema,
    Team: TeamSchema,
    TeamVisibility: TeamVisibilitySchema,
    TimelineComment: TimelineCommentSchema,
    TopicName: TopicNameSchema,
    TrackedTime: TrackedTimeSchema,
    TransferRepoOption: TransferRepoOptionSchema,
    UpdateBranchProtectionPriories: UpdateBranchProtectionPrioriesSchema,
    UpdateBranchRepoOption: UpdateBranchRepoOptionSchema,
    UpdateFileOptions: UpdateFileOptionsSchema,
    UpdatePullReviewOptions: UpdatePullReviewOptionsSchema,
    UpdateRepoAvatarOption: UpdateRepoAvatarOptionSchema,
    UpdateVariableOption: UpdateVariableOptionSchema,
    User: UserSchema,
    UserTypeString: UserTypeStringSchema,
    VisibilityString: VisibilityStringSchema,
    WatchInfo: WatchInfoSchema,
    WikiCommit: WikiCommitSchema,
    WikiCommitList: WikiCommitListSchema,
    WikiPage: WikiPageSchema,
    WikiPageMetaData: WikiPageMetaDataSchema,
  })
  .get('/repos/issues/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReposModel.issueSearchIssuesQuery,
    response: { 200: ReposModel.issueSearchIssuesResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Search for issues across the repositories that the user has access to',
      operationId: 'issueSearchIssues',
    },
  })
  .post('/repos/migrate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MigrateRepoOptions',
    response: { 201: 'Repository', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Migrate a remote git repository',
      operationId: 'repoMigrate',
    },
  })
  .get('/repos/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReposModel.repoSearchQuery,
    response: { 200: 'SearchResults', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Search for repositories', operationId: 'repoSearch' },
  })
  .get('/repos/:template_owner/:template_repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetParams,
    response: { 200: 'Repository', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Get a repository', operationId: 'repoGet' },
  })
  .delete('/repos/:template_owner/:template_repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Delete a repository', operationId: 'repoDelete' },
  })
  .patch('/repos/:template_owner/:template_repo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoEditParams,
    body: 'EditRepoOption',
    response: { 200: 'Repository', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "Edit a repository's properties. Only fields that are set will be changed.",
      operationId: 'repoEdit',
    },
  })
  .get('/repos/:template_owner/:template_repo/actions/artifacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.getArtifactsParams,
    query: ReposModel.getArtifactsQuery,
    response: { 200: 'ActionArtifactsResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Lists all artifacts for a repository',
      operationId: 'getArtifacts',
    },
  })
  .get('/repos/:template_owner/:template_repo/actions/artifacts/:artifact_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.getArtifactParams,
    response: { 200: 'ActionArtifact', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Gets a specific artifact for a workflow run',
      operationId: 'getArtifact',
    },
  })
  .delete(
    '/repos/:template_owner/:template_repo/actions/artifacts/:artifact_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.deleteArtifactParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Deletes a specific artifact for a workflow run',
        operationId: 'deleteArtifact',
      },
    },
  )
  .get(
    '/repos/:template_owner/:template_repo/actions/artifacts/:artifact_id/zip',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.downloadArtifactParams,
      response: { 302: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Downloads a specific artifact for a workflow run redirects to blob url',
        operationId: 'downloadArtifact',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/actions/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.listWorkflowJobsParams,
    query: ReposModel.listWorkflowJobsQuery,
    response: { 200: 'ActionWorkflowJobsResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Lists all jobs for a repository',
      operationId: 'listWorkflowJobs',
    },
  })
  .get('/repos/:template_owner/:template_repo/actions/jobs/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.getWorkflowJobParams,
    response: { 200: 'ActionWorkflowJob', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Gets a specific workflow job for a workflow run',
      operationId: 'getWorkflowJob',
    },
  })
  .get('/repos/:template_owner/:template_repo/actions/jobs/:job_id/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.downloadActionsRunJobLogsParams,
    response: { 200: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Downloads the job logs for a workflow run',
      operationId: 'downloadActionsRunJobLogs',
    },
  })
  .get('/repos/:template_owner/:template_repo/actions/runners', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.getRepoRunnersParams,
    query: ReposModel.getRepoRunnersQuery,
    response: { 200: 'ActionRunnersResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get repo-level runners',
      operationId: 'getRepoRunners',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/actions/runners/registration-token',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoCreateRunnerRegistrationTokenParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['repository'],
        summary: "Get a repository's actions runner registration token",
        operationId: 'repoCreateRunnerRegistrationToken',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/actions/runners/:runner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.getRepoRunnerParams,
    response: { 200: 'ActionRunner', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get a repo-level runner',
      operationId: 'getRepoRunner',
    },
  })
  .delete('/repos/:template_owner/:template_repo/actions/runners/:runner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.deleteRepoRunnerParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a repo-level runner',
      operationId: 'deleteRepoRunner',
    },
  })
  .patch(
    '/repos/:template_owner/:template_repo/actions/runners/:runner_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.updateRepoRunnerParams,
      body: 'EditActionRunnerOption',
      response: { 200: 'ActionRunner', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Update a repo-level runner',
        operationId: 'updateRepoRunner',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/actions/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.getWorkflowRunsParams,
    query: ReposModel.getWorkflowRunsQuery,
    response: { 200: 'ActionWorkflowRunsResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Lists all runs for a repository run',
      operationId: 'getWorkflowRuns',
    },
  })
  .get('/repos/:template_owner/:template_repo/actions/runs/:run', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.GetWorkflowRunParams,
    response: { 200: 'ActionWorkflowRun', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Gets a specific workflow run',
      operationId: 'GetWorkflowRun',
    },
  })
  .delete('/repos/:template_owner/:template_repo/actions/runs/:run', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.deleteActionRunParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a workflow run',
      operationId: 'deleteActionRun',
    },
  })
  .post('/repos/:template_owner/:template_repo/actions/runs/:run/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.approveWorkflowRunParams,
    response: { 200: 'ActionWorkflowRun', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Approve a workflow run that requires approval',
      operationId: 'approveWorkflowRun',
    },
  })
  .get(
    '/repos/:template_owner/:template_repo/actions/runs/:run/artifacts',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.getArtifactsOfRunParams,
      query: ReposModel.getArtifactsOfRunQuery,
      response: { 200: 'ActionArtifactsResponse', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Lists all artifacts for a repository run',
        operationId: 'getArtifactsOfRun',
      },
    },
  )
  .get(
    '/repos/:template_owner/:template_repo/actions/runs/:run/attempts/:attempt',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.getWorkflowRunAttemptParams,
      response: { 200: 'ActionWorkflowRun', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Gets a specific workflow run attempt',
        operationId: 'getWorkflowRunAttempt',
      },
    },
  )
  .get(
    '/repos/:template_owner/:template_repo/actions/runs/:run/attempts/:attempt/jobs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.listWorkflowRunAttemptJobsParams,
      query: ReposModel.listWorkflowRunAttemptJobsQuery,
      response: { 200: 'ActionWorkflowJobsResponse', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Lists all jobs for a workflow run attempt',
        operationId: 'listWorkflowRunAttemptJobs',
      },
    },
  )
  .post('/repos/:template_owner/:template_repo/actions/runs/:run/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.cancelWorkflowRunParams,
    response: { 200: 'ActionWorkflowRun', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Cancel a workflow run and its jobs',
      operationId: 'cancelWorkflowRun',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/actions/runs/:run/force-cancel',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.forceCancelWorkflowRunParams,
      response: { 200: 'ActionWorkflowRun', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Force-cancel a workflow run',
        description:
          'Cancels a workflow run without waiting for its runners to acknowledge the cancellation.\nThe jobs are marked cancelled at once and anything a runner reports for them afterwards is discarded.\nOnly use this endpoint when the workflow run does not respond to `POST /repos/{owner}/{repo}/actions/runs/{run}/cancel`.\n',
        operationId: 'forceCancelWorkflowRun',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/actions/runs/:run/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.listWorkflowRunJobsParams,
    query: ReposModel.listWorkflowRunJobsQuery,
    response: { 200: 'ActionWorkflowJobsResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Lists all jobs for a workflow run',
      operationId: 'listWorkflowRunJobs',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/actions/runs/:run/jobs/:job_id/rerun',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.rerunWorkflowJobParams,
      response: { 201: 'ActionWorkflowJob', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Reruns a specific workflow job in a run',
        operationId: 'rerunWorkflowJob',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/actions/runs/:run/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.getWorkflowRunLogsParams,
    response: { 200: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Download workflow run logs as archive',
      operationId: 'getWorkflowRunLogs',
    },
  })
  .post('/repos/:template_owner/:template_repo/actions/runs/:run/rerun', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.rerunWorkflowRunParams,
    response: { 201: 'ActionWorkflowRun', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Reruns an entire workflow run',
      operationId: 'rerunWorkflowRun',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/actions/runs/:run/rerun-failed-jobs',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.rerunFailedWorkflowRunParams,
      response: { 201: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Reruns all failed jobs in a workflow run',
        operationId: 'rerunFailedWorkflowRun',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/actions/secrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListActionsSecretsParams,
    query: ReposModel.repoListActionsSecretsQuery,
    response: { 200: ReposModel.repoListActionsSecretsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repo's actions secrets",
      operationId: 'repoListActionsSecrets',
    },
  })
  .put(
    '/repos/:template_owner/:template_repo/actions/secrets/:secretname',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.updateRepoSecretParams,
      body: 'CreateOrUpdateSecretOption',
      response: { 201: t.Void(), 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Create or Update a secret value in a repository',
        operationId: 'updateRepoSecret',
      },
    },
  )
  .delete('/repos/:template_owner/:template_repo/actions/secrets/:secretname', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.deleteRepoSecretParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a secret in a repository',
      operationId: 'deleteRepoSecret',
    },
  })
  .get('/repos/:template_owner/:template_repo/actions/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.ListActionTasksParams,
    query: ReposModel.ListActionTasksQuery,
    response: { 200: 'ActionTaskResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repository's action tasks",
      operationId: 'ListActionTasks',
    },
  })
  .get('/repos/:template_owner/:template_repo/actions/variables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.getRepoVariablesListParams,
    query: ReposModel.getRepoVariablesListQuery,
    response: { 200: ReposModel.getRepoVariablesListResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get repo-level variables list',
      operationId: 'getRepoVariablesList',
    },
  })
  .get(
    '/repos/:template_owner/:template_repo/actions/variables/:variablename',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.getRepoVariableParams,
      response: { 200: 'ActionVariable', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Get a repo-level variable',
        operationId: 'getRepoVariable',
      },
    },
  )
  .put(
    '/repos/:template_owner/:template_repo/actions/variables/:variablename',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.updateRepoVariableParams,
      body: 'UpdateVariableOption',
      response: { 201: t.Void(), 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Update a repo-level variable',
        operationId: 'updateRepoVariable',
      },
    },
  )
  .post(
    '/repos/:template_owner/:template_repo/actions/variables/:variablename',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.createRepoVariableParams,
      body: 'CreateVariableOption',
      response: { 201: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Create a repo-level variable',
        operationId: 'createRepoVariable',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/actions/variables/:variablename',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.deleteRepoVariableParams,
      response: { 200: 'ActionVariable', 201: t.Void(), 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Delete a repo-level variable',
        operationId: 'deleteRepoVariable',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/actions/workflows', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.ActionsListRepositoryWorkflowsParams,
    response: { 200: 'ActionWorkflowResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'List repository workflows',
      operationId: 'ActionsListRepositoryWorkflows',
    },
  })
  .get('/repos/:template_owner/:template_repo/actions/workflows/:workflow_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.ActionsGetWorkflowParams,
    response: { 200: 'ActionWorkflow', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Get a workflow', operationId: 'ActionsGetWorkflow' },
  })
  .put(
    '/repos/:template_owner/:template_repo/actions/workflows/:workflow_id/disable',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.ActionsDisableWorkflowParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Disable a workflow',
        operationId: 'ActionsDisableWorkflow',
      },
    },
  )
  .post(
    '/repos/:template_owner/:template_repo/actions/workflows/:workflow_id/dispatches',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.ActionsDispatchWorkflowParams,
      query: ReposModel.ActionsDispatchWorkflowQuery,
      body: 'CreateActionWorkflowDispatch',
      response: { 200: 'RunDetails', 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Create a workflow dispatch event',
        operationId: 'ActionsDispatchWorkflow',
      },
    },
  )
  .put(
    '/repos/:template_owner/:template_repo/actions/workflows/:workflow_id/enable',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.ActionsEnableWorkflowParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Enable a workflow',
        operationId: 'ActionsEnableWorkflow',
      },
    },
  )
  .get(
    '/repos/:template_owner/:template_repo/actions/workflows/:workflow_id/runs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.ActionsListWorkflowRunsParams,
      query: ReposModel.ActionsListWorkflowRunsQuery,
      response: { 200: 'ActionWorkflowRunsResponse', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'List runs for a workflow',
        operationId: 'ActionsListWorkflowRuns',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/activities/feeds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListActivityFeedsParams,
    query: ReposModel.repoListActivityFeedsQuery,
    response: { 200: ReposModel.repoListActivityFeedsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repository's activity feeds",
      operationId: 'repoListActivityFeeds',
    },
  })
  .get('/repos/:template_owner/:template_repo/archive/:archive', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetArchiveParams,
    query: ReposModel.repoGetArchiveQuery,
    response: { 200: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get an archive of a repository',
      operationId: 'repoGetArchive',
    },
  })
  .get('/repos/:template_owner/:template_repo/assignees', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetAssigneesParams,
    response: { 200: ReposModel.repoGetAssigneesResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Return all users that have write access and can be assigned to issues',
      operationId: 'repoGetAssignees',
    },
  })
  .get('/repos/:template_owner/:template_repo/assignees/:assignee', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCheckAssigneeParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Check if a user can be assigned to issues in a repository',
      operationId: 'repoCheckAssignee',
    },
  })
  .post('/repos/:template_owner/:template_repo/avatar', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoUpdateAvatarParams,
    body: 'UpdateRepoAvatarOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Update avatar', operationId: 'repoUpdateAvatar' },
  })
  .delete('/repos/:template_owner/:template_repo/avatar', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteAvatarParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Delete avatar', operationId: 'repoDeleteAvatar' },
  })
  .get('/repos/:template_owner/:template_repo/branch_protections', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListBranchProtectionParams,
    response: { 200: ReposModel.repoListBranchProtectionResponse200 },
    detail: {
      tags: ['repository'],
      summary: 'List branch protections for a repository',
      operationId: 'repoListBranchProtection',
    },
  })
  .post('/repos/:template_owner/:template_repo/branch_protections', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateBranchProtectionParams,
    body: 'CreateBranchProtectionOption',
    response: { 201: 'BranchProtection', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a branch protections for a repository',
      operationId: 'repoCreateBranchProtection',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/branch_protections/priority',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoUpdateBranchProtectionPrioriesParams,
      body: 'UpdateBranchProtectionPriories',
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Update the priorities of branch protections for a repository.',
        operationId: 'repoUpdateBranchProtectionPriories',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/branch_protections/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetBranchProtectionParams,
    response: { 200: 'BranchProtection', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get a specific branch protection for the repository',
      operationId: 'repoGetBranchProtection',
    },
  })
  .delete('/repos/:template_owner/:template_repo/branch_protections/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteBranchProtectionParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a specific branch protection for the repository',
      operationId: 'repoDeleteBranchProtection',
    },
  })
  .patch(
    '/repos/:template_owner/:template_repo/branch_protections/:name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoEditBranchProtectionParams,
      body: 'EditBranchProtectionOption',
      response: { 200: 'BranchProtection', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary:
          'Edit a branch protections for a repository. Only fields that are set will be changed',
        operationId: 'repoEditBranchProtection',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/branches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListBranchesParams,
    query: ReposModel.repoListBranchesQuery,
    response: { 200: ReposModel.repoListBranchesResponse200 },
    detail: {
      tags: ['repository'],
      summary: "List a repository's branches",
      operationId: 'repoListBranches',
    },
  })
  .post('/repos/:template_owner/:template_repo/branches', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateBranchParams,
    body: 'CreateBranchRepoOption',
    response: { 201: 'Branch', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Create a branch', operationId: 'repoCreateBranch' },
  })
  .get('/repos/:template_owner/:template_repo/branches/:branch', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetBranchParams,
    response: { 200: 'Branch', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary:
        'Retrieve a specific branch from a repository, including its effective branch protection',
      operationId: 'repoGetBranch',
    },
  })
  .put('/repos/:template_owner/:template_repo/branches/:branch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoUpdateBranchParams,
    body: 'UpdateBranchRepoOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Update a branch reference to a new commit',
      operationId: 'repoUpdateBranch',
    },
  })
  .delete('/repos/:template_owner/:template_repo/branches/:branch', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteBranchParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a specific branch from a repository',
      operationId: 'repoDeleteBranch',
    },
  })
  .patch('/repos/:template_owner/:template_repo/branches/:branch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoRenameBranchParams,
    body: 'RenameBranchRepoOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Rename a branch', operationId: 'repoRenameBranch' },
  })
  .get('/repos/:template_owner/:template_repo/code/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoSearchCodeParams,
    query: ReposModel.repoSearchCodeQuery,
    response: { 200: 'CodeSearchResults', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Search the code of a repository',
      description:
        'The files of the ref are searched with git grep, which returns at most 50 files. The result window is limited to 1000 files (page * limit).',
      operationId: 'repoSearchCode',
    },
  })
  .get('/repos/:template_owner/:template_repo/collaborators', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListCollaboratorsParams,
    query: ReposModel.repoListCollaboratorsQuery,
    response: { 200: ReposModel.repoListCollaboratorsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repository's collaborators",
      operationId: 'repoListCollaborators',
    },
  })
  .get('/repos/:template_owner/:template_repo/collaborators/:collaborator', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCheckCollaboratorParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Check if a user is a collaborator of a repository',
      operationId: 'repoCheckCollaborator',
    },
  })
  .put(
    '/repos/:template_owner/:template_repo/collaborators/:collaborator',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoAddCollaboratorParams,
      body: 'AddCollaboratorOption',
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Add or Update a collaborator to a repository',
        operationId: 'repoAddCollaborator',
      },
    },
  )
  .delete('/repos/:template_owner/:template_repo/collaborators/:collaborator', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteCollaboratorParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a collaborator from a repository',
      operationId: 'repoDeleteCollaborator',
    },
  })
  .get(
    '/repos/:template_owner/:template_repo/collaborators/:collaborator/permission',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoGetRepoPermissionsParams,
      response: { 200: 'RepoCollaboratorPermission', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Get repository permissions for a user',
        operationId: 'repoGetRepoPermissions',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/commits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetAllCommitsParams,
    query: ReposModel.repoGetAllCommitsQuery,
    response: { 200: ReposModel.repoGetAllCommitsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get a list of all commits from a repository',
      operationId: 'repoGetAllCommits',
    },
  })
  .get('/repos/:template_owner/:template_repo/commits/:ref/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetCombinedStatusByRefParams,
    query: ReposModel.repoGetCombinedStatusByRefQuery,
    response: { 200: 'CombinedStatus', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "Get a commit's combined status, by branch/tag/commit reference",
      operationId: 'repoGetCombinedStatusByRef',
    },
  })
  .get('/repos/:template_owner/:template_repo/commits/:ref/statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListStatusesByRefParams,
    query: ReposModel.repoListStatusesByRefQuery,
    response: { 200: ReposModel.repoListStatusesByRefResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "Get a commit's statuses, by branch/tag/commit reference",
      operationId: 'repoListStatusesByRef',
    },
  })
  .get('/repos/:template_owner/:template_repo/commits/:ref/pull', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetCommitPullRequestParams,
    response: { 200: 'PullRequest', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get the merged pull request of the commit',
      operationId: 'repoGetCommitPullRequest',
    },
  })
  .get('/repos/:template_owner/:template_repo/compare/:basehead', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCompareDiffParams,
    query: ReposModel.repoCompareDiffQuery,
    response: { 200: 'Compare', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get commit comparison information',
      description:
        'By default returns JSON commit comparison information. The raw diff or patch can be\nrequested with the `output` query parameter set to `diff` or `patch` respectively.\n',
      operationId: 'repoCompareDiff',
    },
  })
  .get('/repos/:template_owner/:template_repo/contents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetContentsListParams,
    query: ReposModel.repoGetContentsListQuery,
    response: { 200: ReposModel.repoGetContentsListResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Gets the metadata of all the entries of the root dir.',
      description:
        'This API follows GitHub\'s design, and it is not easy to use. Recommend users to use our "contents-ext" API instead.',
      operationId: 'repoGetContentsList',
    },
  })
  .post('/repos/:template_owner/:template_repo/contents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoChangeFilesParams,
    body: 'ChangeFilesOptions',
    response: { 201: 'FilesResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Modify multiple files in a repository',
      operationId: 'repoChangeFiles',
    },
  })
  .get('/repos/:template_owner/:template_repo/contents-ext/:filepath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetContentsExtParams,
    query: ReposModel.repoGetContentsExtQuery,
    response: { 200: 'ContentsExtResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary:
        'The extended "contents" API, to get file metadata and/or content, or list a directory.',
      description:
        'It guarantees that only one of the response fields is set if the request succeeds. Users can pass "includes=file_content" or "includes=lfs_metadata" to retrieve more fields. "includes=file_content" only works for single file, if you need to retrieve file contents in batch, use "file-contents" API after listing the directory.',
      operationId: 'repoGetContentsExt',
    },
  })
  .get('/repos/:template_owner/:template_repo/contents/:filepath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetContentsParams,
    query: ReposModel.repoGetContentsQuery,
    response: { 200: 'ContentsResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary:
        'Gets the metadata and contents (if a file) of an entry in a repository, or a list of entries if a dir.',
      description:
        'This API follows GitHub\'s design, and it is not easy to use. Recommend users to use the "contents-ext" API instead.',
      operationId: 'repoGetContents',
    },
  })
  .put('/repos/:template_owner/:template_repo/contents/:filepath', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoUpdateFileParams,
    body: 'UpdateFileOptions',
    response: { 200: 'FileResponse', 201: 'FileResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Update a file in a repository if SHA is set, or create the file if SHA is not set',
      operationId: 'repoUpdateFile',
    },
  })
  .post('/repos/:template_owner/:template_repo/contents/:filepath', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateFileParams,
    body: 'CreateFileOptions',
    response: { 201: 'FileResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a file in a repository',
      operationId: 'repoCreateFile',
    },
  })
  .delete('/repos/:template_owner/:template_repo/contents/:filepath', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteFileParams,
    body: 'DeleteFileOptions',
    response: { 200: 'FileDeleteResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a file in a repository',
      operationId: 'repoDeleteFile',
    },
  })
  .post('/repos/:template_owner/:template_repo/diffpatch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoApplyDiffPatchParams,
    body: 'ApplyDiffPatchFileOptions',
    response: { 200: 'FileResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Apply diff patch to repository',
      operationId: 'repoApplyDiffPatch',
    },
  })
  .get('/repos/:template_owner/:template_repo/editorconfig/:filepath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetEditorConfigParams,
    query: ReposModel.repoGetEditorConfigQuery,
    response: { 200: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get the EditorConfig definitions of a file in a repository',
      operationId: 'repoGetEditorConfig',
    },
  })
  .get('/repos/:template_owner/:template_repo/file-contents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetFileContentsParams,
    query: ReposModel.repoGetFileContentsQuery,
    response: { 200: ReposModel.repoGetFileContentsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get the metadata and contents of requested files',
      description:
        'See the POST method. This GET method supports using JSON encoded request body in query parameter.',
      operationId: 'repoGetFileContents',
    },
  })
  .post('/repos/:template_owner/:template_repo/file-contents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetFileContentsPostParams,
    query: ReposModel.repoGetFileContentsPostQuery,
    body: 'GetFilesOptions',
    response: { 200: ReposModel.repoGetFileContentsPostResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get the metadata and contents of requested files',
      description:
        'Uses automatic pagination based on default page size and max response size and returns the maximum allowed number of files. Files which could not be retrieved are null. Files which are too large are being returned with `encoding == null`, `content == null` and `size > 0`, they can be requested separately by using the `download_url`.',
      operationId: 'repoGetFileContentsPost',
    },
  })
  .get('/repos/:template_owner/:template_repo/forks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.listForksParams,
    query: ReposModel.listForksQuery,
    response: { 200: ReposModel.listForksResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repository's forks",
      operationId: 'listForks',
    },
  })
  .post('/repos/:template_owner/:template_repo/forks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.createForkParams,
    body: 'CreateForkOption',
    response: { 202: 'Repository', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Fork a repository', operationId: 'createFork' },
  })
  .get('/repos/:template_owner/:template_repo/git/blobs/:sha', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.GetBlobParams,
    response: { 200: 'GitBlobResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Gets the blob of a repository.',
      operationId: 'GetBlob',
    },
  })
  .get('/repos/:template_owner/:template_repo/git/commits/:sha', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetSingleCommitParams,
    query: ReposModel.repoGetSingleCommitQuery,
    response: { 200: 'Commit', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary:
        'Get a single commit from a repository, it has a GitHub-compatible alias "/repos/{owner}/{repo}/commits/{ref}"',
      operationId: 'repoGetSingleCommit',
    },
  })
  .get('/repos/:template_owner/:template_repo/git/notes/:sha', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetNoteParams,
    query: ReposModel.repoGetNoteQuery,
    response: { 200: 'Note', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get a note corresponding to a single commit from a repository',
      operationId: 'repoGetNote',
    },
  })
  .get('/repos/:template_owner/:template_repo/git/refs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListAllGitRefsParams,
    response: { 200: ReposModel.repoListAllGitRefsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "Get specified ref or filtered repository's refs",
      operationId: 'repoListAllGitRefs',
    },
  })
  .get('/repos/:template_owner/:template_repo/git/refs/:ref', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListGitRefsParams,
    response: { 200: ReposModel.repoListGitRefsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "Get specified ref or filtered repository's refs",
      operationId: 'repoListGitRefs',
    },
  })
  .get('/repos/:template_owner/:template_repo/git/tags/:sha', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.GetAnnotatedTagParams,
    response: { 200: 'AnnotatedTag', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Gets the tag object of an annotated tag (not lightweight tags)',
      operationId: 'GetAnnotatedTag',
    },
  })
  .get('/repos/:template_owner/:template_repo/git/trees/:sha', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.GetTreeParams,
    query: ReposModel.GetTreeQuery,
    response: { 200: 'GitTreeResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Gets the tree of a repository.',
      operationId: 'GetTree',
    },
  })
  .get('/repos/:template_owner/:template_repo/hooks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListHooksParams,
    query: ReposModel.repoListHooksQuery,
    response: { 200: ReposModel.repoListHooksResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'List the hooks in a repository',
      operationId: 'repoListHooks',
    },
  })
  .post('/repos/:template_owner/:template_repo/hooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateHookParams,
    body: 'CreateHookOption',
    response: { 201: 'Hook', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Create a hook', operationId: 'repoCreateHook' },
  })
  .get('/repos/:template_owner/:template_repo/hooks/git', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListGitHooksParams,
    response: { 200: ReposModel.repoListGitHooksResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'List the Git hooks in a repository',
      operationId: 'repoListGitHooks',
    },
  })
  .get('/repos/:template_owner/:template_repo/hooks/git/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetGitHookParams,
    response: { 200: 'GitHook', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Get a Git hook', operationId: 'repoGetGitHook' },
  })
  .delete('/repos/:template_owner/:template_repo/hooks/git/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteGitHookParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a Git hook in a repository',
      operationId: 'repoDeleteGitHook',
    },
  })
  .patch('/repos/:template_owner/:template_repo/hooks/git/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoEditGitHookParams,
    body: 'EditGitHookOption',
    response: { 200: 'GitHook', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Edit a Git hook in a repository',
      operationId: 'repoEditGitHook',
    },
  })
  .get('/repos/:template_owner/:template_repo/hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetHookParams,
    response: { 200: 'Hook', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Get a hook', operationId: 'repoGetHook' },
  })
  .delete('/repos/:template_owner/:template_repo/hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteHookParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a hook in a repository',
      operationId: 'repoDeleteHook',
    },
  })
  .patch('/repos/:template_owner/:template_repo/hooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoEditHookParams,
    body: 'EditHookOption',
    response: { 200: 'Hook', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Edit a hook in a repository',
      operationId: 'repoEditHook',
    },
  })
  .get('/repos/:template_owner/:template_repo/hooks/:id/deliveries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListHookDeliveriesParams,
    query: ReposModel.repoListHookDeliveriesQuery,
    response: { 200: ReposModel.repoListHookDeliveriesResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'List the deliveries of a hook in a repository',
      operationId: 'repoListHookDeliveries',
    },
  })
  .get('/repos/:template_owner/:template_repo/hooks/:id/deliveries/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetHookDeliveryParams,
    response: { 200: 'HookDelivery', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get a delivery of a hook in a repository',
      operationId: 'repoGetHookDelivery',
    },
  })
  .post('/repos/:template_owner/:template_repo/hooks/:id/tests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoTestHookParams,
    query: ReposModel.repoTestHookQuery,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Test a push webhook', operationId: 'repoTestHook' },
  })
  .get('/repos/:template_owner/:template_repo/issue_config', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetIssueConfigParams,
    response: { 200: 'IssueConfig', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Returns the issue config for a repo',
      operationId: 'repoGetIssueConfig',
    },
  })
  .get('/repos/:template_owner/:template_repo/issue_config/validate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoValidateIssueConfigParams,
    response: { 200: 'IssueConfigValidation', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Returns the validation information for a issue config',
      operationId: 'repoValidateIssueConfig',
    },
  })
  .get('/repos/:template_owner/:template_repo/issue_templates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetIssueTemplatesParams,
    response: { 200: ReposModel.repoGetIssueTemplatesResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get available issue templates for a repository',
      operationId: 'repoGetIssueTemplates',
    },
  })
  .get('/repos/:template_owner/:template_repo/issues', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueListIssuesParams,
    query: ReposModel.issueListIssuesQuery,
    response: { 200: ReposModel.issueListIssuesResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: "List a repository's issues",
      operationId: 'issueListIssues',
    },
  })
  .post('/repos/:template_owner/:template_repo/issues', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueCreateIssueParams,
    body: 'CreateIssueOption',
    response: { 201: 'Issue', default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary:
        'Create an issue. If using deadline only the date will be taken into account, and time of day ignored.',
      operationId: 'issueCreateIssue',
    },
  })
  .get('/repos/:template_owner/:template_repo/issues/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueGetRepoCommentsParams,
    query: ReposModel.issueGetRepoCommentsQuery,
    response: { 200: ReposModel.issueGetRepoCommentsResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'List all comments in a repository',
      operationId: 'issueGetRepoComments',
    },
  })
  .get('/repos/:template_owner/:template_repo/issues/comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueGetCommentParams,
    response: { 200: 'Comment', 204: t.Void(), default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Get a comment', operationId: 'issueGetComment' },
  })
  .delete('/repos/:template_owner/:template_repo/issues/comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueDeleteCommentParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Delete a comment', operationId: 'issueDeleteComment' },
  })
  .patch('/repos/:template_owner/:template_repo/issues/comments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueEditCommentParams,
    body: 'EditIssueCommentOption',
    response: { 200: 'Comment', 204: t.Void(), default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Edit a comment', operationId: 'issueEditComment' },
  })
  .get('/repos/:template_owner/:template_repo/issues/comments/:id/assets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueListIssueCommentAttachmentsParams,
    response: { 200: ReposModel.issueListIssueCommentAttachmentsResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: "List comment's attachments",
      operationId: 'issueListIssueCommentAttachments',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/issues/comments/:id/assets',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueCreateIssueCommentAttachmentParams,
      query: ReposModel.issueCreateIssueCommentAttachmentQuery,
      body: ReposModel.issueCreateIssueCommentAttachmentBody,
      response: { 201: 'Attachment', default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Create a comment attachment',
        operationId: 'issueCreateIssueCommentAttachment',
      },
    },
  )
  .get(
    '/repos/:template_owner/:template_repo/issues/comments/:id/assets/:attachment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueGetIssueCommentAttachmentParams,
      response: { 200: 'Attachment', default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Get a comment attachment',
        operationId: 'issueGetIssueCommentAttachment',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/issues/comments/:id/assets/:attachment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueDeleteIssueCommentAttachmentParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Delete a comment attachment',
        operationId: 'issueDeleteIssueCommentAttachment',
      },
    },
  )
  .patch(
    '/repos/:template_owner/:template_repo/issues/comments/:id/assets/:attachment_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueEditIssueCommentAttachmentParams,
      body: 'EditAttachmentOptions',
      response: { 201: 'Attachment', default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Edit a comment attachment',
        operationId: 'issueEditIssueCommentAttachment',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/issues/comments/:id/reactions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueGetCommentReactionsParams,
    response: { 200: ReposModel.issueGetCommentReactionsResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Get a list of reactions from a comment of an issue',
      operationId: 'issueGetCommentReactions',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/issues/comments/:id/reactions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issuePostCommentReactionParams,
      body: 'EditReactionOption',
      response: { 200: 'Reaction', 201: 'Reaction', default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Add a reaction to a comment of an issue',
        operationId: 'issuePostCommentReaction',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/issues/comments/:id/reactions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueDeleteCommentReactionParams,
      body: 'EditReactionOption',
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Remove a reaction from a comment of an issue',
        operationId: 'issueDeleteCommentReaction',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/issues/pinned', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListPinnedIssuesParams,
    response: { 200: ReposModel.repoListPinnedIssuesResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repo's pinned issues",
      operationId: 'repoListPinnedIssues',
    },
  })
  .get('/repos/:template_owner/:template_repo/issues/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueGetIssueParams,
    response: { 200: 'Issue', default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Get an issue', operationId: 'issueGetIssue' },
  })
  .delete('/repos/:template_owner/:template_repo/issues/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueDeleteParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Delete an issue', operationId: 'issueDelete' },
  })
  .patch('/repos/:template_owner/:template_repo/issues/:index', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueEditIssueParams,
    body: 'EditIssueOption',
    response: { 201: 'Issue', default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary:
        'Edit an issue. If using deadline only the date will be taken into account, and time of day ignored.',
      description:
        "Pass `content_version` to enable optimistic locking on body edits.\nIf the version doesn't match the current value, the request fails with 409 Conflict.\n",
      operationId: 'issueEditIssue',
    },
  })
  .get('/repos/:template_owner/:template_repo/issues/:index/assets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueListIssueAttachmentsParams,
    response: { 200: ReposModel.issueListIssueAttachmentsResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: "List issue's attachments",
      operationId: 'issueListIssueAttachments',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/issues/:index/assets',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueCreateIssueAttachmentParams,
      query: ReposModel.issueCreateIssueAttachmentQuery,
      body: ReposModel.issueCreateIssueAttachmentBody,
      response: { 201: 'Attachment', default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Create an issue attachment',
        operationId: 'issueCreateIssueAttachment',
      },
    },
  )
  .get(
    '/repos/:template_owner/:template_repo/issues/:index/assets/:attachment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueGetIssueAttachmentParams,
      response: { 200: 'Attachment', default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Get an issue attachment',
        operationId: 'issueGetIssueAttachment',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/issues/:index/assets/:attachment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueDeleteIssueAttachmentParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Delete an issue attachment',
        operationId: 'issueDeleteIssueAttachment',
      },
    },
  )
  .patch(
    '/repos/:template_owner/:template_repo/issues/:index/assets/:attachment_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueEditIssueAttachmentParams,
      body: 'EditAttachmentOptions',
      response: { 201: 'Attachment', default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Edit an issue attachment',
        operationId: 'issueEditIssueAttachment',
      },
    },
  )
  .post('/repos/:template_owner/:template_repo/issues/:index/assignees', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueAddAssigneesParams,
    body: 'IssueAssigneesOption',
    response: { 201: 'Issue', default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Add assignees to an issue',
      operationId: 'issueAddAssignees',
    },
  })
  .delete(
    '/repos/:template_owner/:template_repo/issues/:index/assignees',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueRemoveAssigneesParams,
      body: 'IssueAssigneesOption',
      response: { 200: 'Issue', default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Remove assignees from an issue',
        operationId: 'issueRemoveAssignees',
      },
    },
  )
  .get(
    '/repos/:template_owner/:template_repo/issues/:index/assignees/:assignee',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueCheckAssigneeParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Check if a user can be assigned to an issue',
        operationId: 'issueCheckAssignee',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/issues/:index/blocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueListBlocksParams,
    query: ReposModel.issueListBlocksQuery,
    response: { 200: ReposModel.issueListBlocksResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'List issues that are blocked by this issue',
      operationId: 'issueListBlocks',
    },
  })
  .post('/repos/:template_owner/:template_repo/issues/:index/blocks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueCreateIssueBlockingParams,
    body: 'IssueMeta',
    response: { 201: 'Issue', default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Block the issue given in the body by the issue in path',
      operationId: 'issueCreateIssueBlocking',
    },
  })
  .delete('/repos/:template_owner/:template_repo/issues/:index/blocks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueRemoveIssueBlockingParams,
    body: 'IssueMeta',
    response: { 200: 'Issue', default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Unblock the issue given in the body by the issue in path',
      operationId: 'issueRemoveIssueBlocking',
    },
  })
  .get('/repos/:template_owner/:template_repo/issues/:index/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueGetCommentsParams,
    query: ReposModel.issueGetCommentsQuery,
    response: { 200: ReposModel.issueGetCommentsResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'List all comments on an issue',
      operationId: 'issueGetComments',
    },
  })
  .post('/repos/:template_owner/:template_repo/issues/:index/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueCreateCommentParams,
    body: 'CreateIssueCommentOption',
    response: { 201: 'Comment', default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Add a comment to an issue',
      operationId: 'issueCreateComment',
    },
  })
  .delete('/repos/:template_owner/:template_repo/issues/:index/comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueDeleteCommentDeprecatedParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Delete a comment',
      operationId: 'issueDeleteCommentDeprecated',
    },
  })
  .patch(
    '/repos/:template_owner/:template_repo/issues/:index/comments/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueEditCommentDeprecatedParams,
      body: 'EditIssueCommentOption',
      response: { 200: 'Comment', 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Edit a comment',
        operationId: 'issueEditCommentDeprecated',
      },
    },
  )
  .post('/repos/:template_owner/:template_repo/issues/:index/deadline', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueEditIssueDeadlineParams,
    body: 'EditDeadlineOption',
    response: { 201: 'IssueDeadline', default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary:
        'Set an issue deadline. If set to null, the deadline is deleted. If using deadline only the date will be taken into account, and time of day ignored.',
      operationId: 'issueEditIssueDeadline',
    },
  })
  .get(
    '/repos/:template_owner/:template_repo/issues/:index/dependencies',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueListIssueDependenciesParams,
      query: ReposModel.issueListIssueDependenciesQuery,
      response: { 200: ReposModel.issueListIssueDependenciesResponse200, default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: "List an issue's dependencies, i.e all issues that block this issue.",
        operationId: 'issueListIssueDependencies',
      },
    },
  )
  .post(
    '/repos/:template_owner/:template_repo/issues/:index/dependencies',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueCreateIssueDependenciesParams,
      body: 'IssueMeta',
      response: { 201: 'Issue', default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Make the issue in the url depend on the issue in the form.',
        operationId: 'issueCreateIssueDependencies',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/issues/:index/dependencies',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueRemoveIssueDependenciesParams,
      body: 'IssueMeta',
      response: { 200: 'Issue', default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Remove an issue dependency',
        operationId: 'issueRemoveIssueDependencies',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/issues/:index/labels', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueGetLabelsParams,
    response: { 200: ReposModel.issueGetLabelsResponse200, default: 'APIError' },
    detail: { tags: ['issue'], summary: "Get an issue's labels", operationId: 'issueGetLabels' },
  })
  .put('/repos/:template_owner/:template_repo/issues/:index/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueReplaceLabelsParams,
    body: 'IssueLabelsOption',
    response: { 200: ReposModel.issueReplaceLabelsResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: "Replace an issue's labels",
      operationId: 'issueReplaceLabels',
    },
  })
  .post('/repos/:template_owner/:template_repo/issues/:index/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueAddLabelParams,
    body: 'IssueLabelsOption',
    response: { 200: ReposModel.issueAddLabelResponse200, default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Add a label to an issue', operationId: 'issueAddLabel' },
  })
  .delete('/repos/:template_owner/:template_repo/issues/:index/labels', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueClearLabelsParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Remove all labels from an issue',
      operationId: 'issueClearLabels',
    },
  })
  .delete('/repos/:template_owner/:template_repo/issues/:index/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueRemoveLabelParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Remove a label from an issue',
      operationId: 'issueRemoveLabel',
    },
  })
  .put('/repos/:template_owner/:template_repo/issues/:index/lock', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueLockIssueParams,
    body: 'LockIssueOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Lock an issue', operationId: 'issueLockIssue' },
  })
  .delete('/repos/:template_owner/:template_repo/issues/:index/lock', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueUnlockIssueParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Unlock an issue', operationId: 'issueUnlockIssue' },
  })
  .post('/repos/:template_owner/:template_repo/issues/:index/pin', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.pinIssueParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Pin an Issue', operationId: 'pinIssue' },
  })
  .delete('/repos/:template_owner/:template_repo/issues/:index/pin', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.unpinIssueParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Unpin an Issue', operationId: 'unpinIssue' },
  })
  .patch('/repos/:template_owner/:template_repo/issues/:index/pin/:position', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.moveIssuePinParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Moves the Pin to the given Position',
      operationId: 'moveIssuePin',
    },
  })
  .get('/repos/:template_owner/:template_repo/issues/:index/reactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueGetIssueReactionsParams,
    query: ReposModel.issueGetIssueReactionsQuery,
    response: { 200: ReposModel.issueGetIssueReactionsResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Get a list reactions of an issue',
      operationId: 'issueGetIssueReactions',
    },
  })
  .post('/repos/:template_owner/:template_repo/issues/:index/reactions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issuePostIssueReactionParams,
    body: 'EditReactionOption',
    response: { 200: 'Reaction', 201: 'Reaction', default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Add a reaction to an issue',
      operationId: 'issuePostIssueReaction',
    },
  })
  .delete(
    '/repos/:template_owner/:template_repo/issues/:index/reactions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueDeleteIssueReactionParams,
      body: 'EditReactionOption',
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Remove a reaction from an issue',
        operationId: 'issueDeleteIssueReaction',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/issues/:index/stopwatch/delete',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueDeleteStopWatchParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: "Delete an issue's existing stopwatch.",
        operationId: 'issueDeleteStopWatch',
      },
    },
  )
  .post('/repos/:template_owner/:template_repo/issues/:index/stopwatch/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueStartStopWatchParams,
    response: { 201: t.Void(), default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Start stopwatch on an issue.',
      operationId: 'issueStartStopWatch',
    },
  })
  .post('/repos/:template_owner/:template_repo/issues/:index/stopwatch/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueStopStopWatchParams,
    response: { 201: t.Void(), default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: "Stop an issue's existing stopwatch.",
      operationId: 'issueStopStopWatch',
    },
  })
  .get(
    '/repos/:template_owner/:template_repo/issues/:index/subscriptions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueSubscriptionsParams,
      query: ReposModel.issueSubscriptionsQuery,
      response: { 200: ReposModel.issueSubscriptionsResponse200, default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Get users who subscribed on an issue.',
        operationId: 'issueSubscriptions',
      },
    },
  )
  .get(
    '/repos/:template_owner/:template_repo/issues/:index/subscriptions/check',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueCheckSubscriptionParams,
      response: { 200: 'WatchInfo', default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Check if user is subscribed to an issue',
        operationId: 'issueCheckSubscription',
      },
    },
  )
  .put(
    '/repos/:template_owner/:template_repo/issues/:index/subscriptions/:user',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueAddSubscriptionParams,
      response: { 200: t.Void(), 201: t.Void(), 304: t.Void(), default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Subscribe user to issue',
        operationId: 'issueAddSubscription',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/issues/:index/subscriptions/:user',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.issueDeleteSubscriptionParams,
      response: { 200: t.Void(), 201: t.Void(), 304: t.Void(), default: 'APIError' },
      detail: {
        tags: ['issue'],
        summary: 'Unsubscribe user from issue',
        operationId: 'issueDeleteSubscription',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/issues/:index/timeline', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueGetCommentsAndTimelineParams,
    query: ReposModel.issueGetCommentsAndTimelineQuery,
    response: { 200: ReposModel.issueGetCommentsAndTimelineResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'List all comments and events on an issue',
      operationId: 'issueGetCommentsAndTimeline',
    },
  })
  .get('/repos/:template_owner/:template_repo/issues/:index/times', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueTrackedTimesParams,
    query: ReposModel.issueTrackedTimesQuery,
    response: { 200: ReposModel.issueTrackedTimesResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: "List an issue's tracked times",
      operationId: 'issueTrackedTimes',
    },
  })
  .post('/repos/:template_owner/:template_repo/issues/:index/times', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueAddTimeParams,
    body: 'AddTimeOption',
    response: { 200: 'TrackedTime', default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Add tracked time to a issue',
      operationId: 'issueAddTime',
    },
  })
  .delete('/repos/:template_owner/:template_repo/issues/:index/times', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueResetTimeParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Reset a tracked time of an issue',
      operationId: 'issueResetTime',
    },
  })
  .delete('/repos/:template_owner/:template_repo/issues/:index/times/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueDeleteTimeParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: 'Delete specific tracked time',
      operationId: 'issueDeleteTime',
    },
  })
  .get('/repos/:template_owner/:template_repo/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListKeysParams,
    query: ReposModel.repoListKeysQuery,
    response: { 200: ReposModel.repoListKeysResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repository's keys",
      operationId: 'repoListKeys',
    },
  })
  .post('/repos/:template_owner/:template_repo/keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateKeyParams,
    body: 'CreateKeyOption',
    response: { 201: 'DeployKey', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Add a key to a repository',
      operationId: 'repoCreateKey',
    },
  })
  .post('/repos/:template_owner/:template_repo/keys/tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateDeployTokenParams,
    body: 'CreateDeployKeyTokenOption',
    response: { 201: 'DeployKey', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Add a deploy token to a repository, it authenticates git over HTTPS',
      operationId: 'repoCreateDeployToken',
    },
  })
  .get('/repos/:template_owner/:template_repo/keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetKeyParams,
    response: { 200: 'DeployKey', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "Get a repository's key by id",
      operationId: 'repoGetKey',
    },
  })
  .delete('/repos/:template_owner/:template_repo/keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteKeyParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a key from a repository',
      operationId: 'repoDeleteKey',
    },
  })
  .get('/repos/:template_owner/:template_repo/labels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueListLabelsParams,
    query: ReposModel.issueListLabelsQuery,
    response: { 200: ReposModel.issueListLabelsResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: "Get all of a repository's labels",
      operationId: 'issueListLabels',
    },
  })
  .post('/repos/:template_owner/:template_repo/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueCreateLabelParams,
    body: 'CreateLabelOption',
    response: { 201: 'Label', default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Create a label', operationId: 'issueCreateLabel' },
  })
  .get('/repos/:template_owner/:template_repo/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueGetLabelParams,
    response: { 200: 'Label', default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Get a single label', operationId: 'issueGetLabel' },
  })
  .delete('/repos/:template_owner/:template_repo/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueDeleteLabelParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Delete a label', operationId: 'issueDeleteLabel' },
  })
  .patch('/repos/:template_owner/:template_repo/labels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueEditLabelParams,
    body: 'EditLabelOption',
    response: { 200: 'Label', default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Update a label', operationId: 'issueEditLabel' },
  })
  .get('/repos/:template_owner/:template_repo/languages', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetLanguagesParams,
    response: { 200: ReposModel.repoGetLanguagesResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get languages and number of bytes of code written',
      operationId: 'repoGetLanguages',
    },
  })
  .get('/repos/:template_owner/:template_repo/licenses', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetLicensesParams,
    response: { 200: ReposModel.repoGetLicensesResponse200, default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Get repo licenses', operationId: 'repoGetLicenses' },
  })
  .get('/repos/:template_owner/:template_repo/media/:filepath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetRawFileOrLFSParams,
    query: ReposModel.repoGetRawFileOrLFSQuery,
    response: { 200: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "Get a file or it's LFS object from a repository",
      operationId: 'repoGetRawFileOrLFS',
    },
  })
  .get('/repos/:template_owner/:template_repo/merge-queue/:branch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListMergeQueueParams,
    query: ReposModel.repoListMergeQueueQuery,
    response: { 200: ReposModel.repoListMergeQueueResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'List the merge queue of a branch in merge order',
      operationId: 'repoListMergeQueue',
    },
  })
  .delete('/repos/:template_owner/:template_repo/merge-queue/:branch', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoClearMergeQueueParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Remove all pull requests from the merge queue of a branch',
      operationId: 'repoClearMergeQueue',
    },
  })
  .post('/repos/:template_owner/:template_repo/merge-upstream', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoMergeUpstreamParams,
    body: 'MergeUpstreamRequest',
    response: { 200: 'MergeUpstreamResponse', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Merge a branch from upstream',
      operationId: 'repoMergeUpstream',
    },
  })
  .get('/repos/:template_owner/:template_repo/milestones', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueGetMilestonesListParams,
    query: ReposModel.issueGetMilestonesListQuery,
    response: { 200: ReposModel.issueGetMilestonesListResponse200, default: 'APIError' },
    detail: {
      tags: ['issue'],
      summary: "Get all of a repository's opened milestones",
      operationId: 'issueGetMilestonesList',
    },
  })
  .post('/repos/:template_owner/:template_repo/milestones', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueCreateMilestoneParams,
    body: 'CreateMilestoneOption',
    response: { 201: 'Milestone', default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Create a milestone', operationId: 'issueCreateMilestone' },
  })
  .get('/repos/:template_owner/:template_repo/milestones/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueGetMilestoneParams,
    response: { 200: 'Milestone', default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Get a milestone', operationId: 'issueGetMilestone' },
  })
  .delete('/repos/:template_owner/:template_repo/milestones/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueDeleteMilestoneParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Delete a milestone', operationId: 'issueDeleteMilestone' },
  })
  .patch('/repos/:template_owner/:template_repo/milestones/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.issueEditMilestoneParams,
    body: 'EditMilestoneOption',
    response: { 200: 'Milestone', default: 'APIError' },
    detail: { tags: ['issue'], summary: 'Update a milestone', operationId: 'issueEditMilestone' },
  })
  .post('/repos/:template_owner/:template_repo/mirror-sync', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoMirrorSyncParams,
    response: { 200: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Sync a mirrored repository',
      operationId: 'repoMirrorSync',
    },
  })
  .get('/repos/:template_owner/:template_repo/new_pin_allowed', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoNewPinAllowedParams,
    response: { 200: 'NewIssuePinsAllowed', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Returns if new Issue Pins are allowed',
      operationId: 'repoNewPinAllowed',
    },
  })
  .get('/repos/:template_owner/:template_repo/notifications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.notifyGetRepoListParams,
    query: ReposModel.notifyGetRepoListQuery,
    response: { 200: ReposModel.notifyGetRepoListResponse200 },
    detail: {
      tags: ['notification'],
      summary: "List users's notification threads on a specific repo",
      operationId: 'notifyGetRepoList',
    },
  })
  .put('/repos/:template_owner/:template_repo/notifications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.notifyReadRepoListParams,
    query: ReposModel.notifyReadRepoListQuery,
    response: { 205: ReposModel.notifyReadRepoListResponse205 },
    detail: {
      tags: ['notification'],
      summary: 'Mark notification threads as read, pinned or unread on a specific repo',
      operationId: 'notifyReadRepoList',
    },
  })
  .get('/repos/:template_owner/:template_repo/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListProjectsParams,
    query: ReposModel.repoListProjectsQuery,
    response: { 200: ReposModel.repoListProjectsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repository's projects",
      operationId: 'repoListProjects',
    },
  })
  .post('/repos/:template_owner/:template_repo/projects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateProjectParams,
    body: 'CreateProjectOption',
    response: { 201: 'Project', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a project owned by a repository',
      operationId: 'repoCreateProject',
    },
  })
  .get('/repos/:template_owner/:template_repo/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetProjectParams,
    response: { 200: 'Project', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Get a project', operationId: 'repoGetProject' },
  })
  .delete('/repos/:template_owner/:template_repo/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteProjectParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Delete a project', operationId: 'repoDeleteProject' },
  })
  .patch('/repos/:template_owner/:template_repo/projects/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoEditProjectParams,
    body: 'EditProjectOption',
    response: { 200: 'Project', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Edit a project', operationId: 'repoEditProject' },
  })
  .get('/repos/:template_owner/:template_repo/projects/:id/columns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListProjectColumnsParams,
    query: ReposModel.repoListProjectColumnsQuery,
    response: { 200: ReposModel.repoListProjectColumnsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a project's columns",
      operationId: 'repoListProjectColumns',
    },
  })
  .post('/repos/:template_owner/:template_repo/projects/:id/columns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateProjectColumnParams,
    body: 'CreateProjectColumnOption',
    response: { 201: 'ProjectColumn', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a column in a project',
      operationId: 'repoCreateProjectColumn',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/projects/:id/columns/move',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoMoveProjectColumnsParams,
      body: 'MoveProjectColumnsOption',
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: "Reorder a project's columns",
        description:
          'Reorders every column of the project at once. The body lists all column IDs in their new order.',
        operationId: 'repoMoveProjectColumns',
      },
    },
  )
  .get(
    '/repos/:template_owner/:template_repo/projects/:id/columns/:column_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoGetProjectColumnParams,
      response: { 200: 'ProjectColumn', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Get a project column',
        operationId: 'repoGetProjectColumn',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/projects/:id/columns/:column_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoDeleteProjectColumnParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Delete a project column',
        description:
          'The default column cannot be deleted while it is still the column new issues land in.',
        operationId: 'repoDeleteProjectColumn',
      },
    },
  )
  .patch(
    '/repos/:template_owner/:template_repo/projects/:id/columns/:column_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoEditProjectColumnParams,
      body: 'EditProjectColumnOption',
      response: { 200: 'ProjectColumn', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Edit a project column',
        operationId: 'repoEditProjectColumn',
      },
    },
  )
  .post(
    '/repos/:template_owner/:template_repo/projects/:id/columns/:column_id/default',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoSetDefaultProjectColumnParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: "Set a project's default column",
        description: 'The default column is where newly assigned issues land.',
        operationId: 'repoSetDefaultProjectColumn',
      },
    },
  )
  .get(
    '/repos/:template_owner/:template_repo/projects/:id/columns/:column_id/issues',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoListProjectColumnIssuesParams,
      query: ReposModel.repoListProjectColumnIssuesQuery,
      response: { 200: ReposModel.repoListProjectColumnIssuesResponse200, default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'List the issues in a project column',
        operationId: 'repoListProjectColumnIssues',
      },
    },
  )
  .post(
    '/repos/:template_owner/:template_repo/projects/:id/columns/:column_id/issues/:issue_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoAddIssueToProjectColumnParams,
      response: { 201: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Add an issue to a project column',
        description:
          'Assigns the issue to the project if it is not a member yet, then places it in the column.',
        operationId: 'repoAddIssueToProjectColumn',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/projects/:id/columns/:column_id/issues/:issue_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoRemoveIssueFromProjectColumnParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Remove an issue from a project column',
        operationId: 'repoRemoveIssueFromProjectColumn',
      },
    },
  )
  .post(
    '/repos/:template_owner/:template_repo/projects/:id/issues/:issue_id/move',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoMoveProjectIssueParams,
      body: 'MoveProjectIssueOption',
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: "Move an issue between a project's columns",
        operationId: 'repoMoveProjectIssue',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/projects/:id/workflows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListProjectWorkflowsParams,
    query: ReposModel.repoListProjectWorkflowsQuery,
    response: { 200: ReposModel.repoListProjectWorkflowsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a project's workflows",
      operationId: 'repoListProjectWorkflows',
    },
  })
  .post('/repos/:template_owner/:template_repo/projects/:id/workflows', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateProjectWorkflowParams,
    body: 'CreateProjectWorkflowOption',
    response: { 201: 'ProjectWorkflow', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a project workflow',
      operationId: 'repoCreateProjectWorkflow',
    },
  })
  .get(
    '/repos/:template_owner/:template_repo/projects/:id/workflows/:workflow_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoGetProjectWorkflowParams,
      response: { 200: 'ProjectWorkflow', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Get a project workflow',
        operationId: 'repoGetProjectWorkflow',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/projects/:id/workflows/:workflow_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoDeleteProjectWorkflowParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Delete a project workflow',
        operationId: 'repoDeleteProjectWorkflow',
      },
    },
  )
  .patch(
    '/repos/:template_owner/:template_repo/projects/:id/workflows/:workflow_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoEditProjectWorkflowParams,
      body: 'EditProjectWorkflowOption',
      response: { 200: 'ProjectWorkflow', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Edit a project workflow',
        operationId: 'repoEditProjectWorkflow',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/pulls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListPullRequestsParams,
    query: ReposModel.repoListPullRequestsQuery,
    response: { 200: ReposModel.repoListPullRequestsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repo's pull requests",
      operationId: 'repoListPullRequests',
    },
  })
  .post('/repos/:template_owner/:template_repo/pulls', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreatePullRequestParams,
    body: 'CreatePullRequestOption',
    response: { 201: 'PullRequest', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a pull request',
      operationId: 'repoCreatePullRequest',
    },
  })
  .post('/repos/:template_owner/:template_repo/pulls/comments/:id/resolve', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoResolvePullReviewCommentParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Resolve a pull request review comment',
      operationId: 'repoResolvePullReviewComment',
    },
  })
  .post('/repos/:template_owner/:template_repo/pulls/comments/:id/unresolve', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoUnresolvePullReviewCommentParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Unresolve a pull request review comment',
      operationId: 'repoUnresolvePullReviewComment',
    },
  })
  .get('/repos/:template_owner/:template_repo/pulls/pinned', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListPinnedPullRequestsParams,
    response: { 200: ReposModel.repoListPinnedPullRequestsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repo's pinned pull requests",
      operationId: 'repoListPinnedPullRequests',
    },
  })
  .get('/repos/:template_owner/:template_repo/pulls/:index/:head', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetPullRequestByBaseHeadParams,
    response: { 200: 'PullRequest', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get a pull request by base and head',
      operationId: 'repoGetPullRequestByBaseHead',
    },
  })
  .get('/repos/:template_owner/:template_repo/pulls/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetPullRequestParams,
    response: { 200: 'PullRequest', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get a pull request',
      operationId: 'repoGetPullRequest',
    },
  })
  .patch('/repos/:template_owner/:template_repo/pulls/:index', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoEditPullRequestParams,
    body: 'EditPullRequestOption',
    response: { 201: 'PullRequest', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary:
        'Update a pull request. If using deadline only the date will be taken into account, and time of day ignored.',
      operationId: 'repoEditPullRequest',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/pulls/:index/comments/:id/replies',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoCreatePullReviewCommentReplyParams,
      body: 'CreatePullReviewCommentReplyOptions',
      response: { 201: 'PullReviewComment', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Reply to a pull request review comment',
        operationId: 'repoCreatePullReviewCommentReply',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/pulls/:index/commits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetPullRequestCommitsParams,
    query: ReposModel.repoGetPullRequestCommitsQuery,
    response: { 200: ReposModel.repoGetPullRequestCommitsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get commits for a pull request',
      operationId: 'repoGetPullRequestCommits',
    },
  })
  .get('/repos/:template_owner/:template_repo/pulls/:index/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetPullRequestFilesParams,
    query: ReposModel.repoGetPullRequestFilesQuery,
    response: { 200: ReposModel.repoGetPullRequestFilesResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get changed files for a pull request',
      operationId: 'repoGetPullRequestFiles',
    },
  })
  .get('/repos/:template_owner/:template_repo/pulls/:index/merge', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoPullRequestIsMergedParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Check if a pull request has been merged',
      operationId: 'repoPullRequestIsMerged',
    },
  })
  .post('/repos/:template_owner/:template_repo/pulls/:index/merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoMergePullRequestParams,
    body: 'MergePullRequestOption',
    response: { 200: t.Void(), 201: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Merge a pull request',
      operationId: 'repoMergePullRequest',
    },
  })
  .delete('/repos/:template_owner/:template_repo/pulls/:index/merge', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCancelScheduledAutoMergeParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Cancel the scheduled auto merge for the given pull request',
      operationId: 'repoCancelScheduledAutoMerge',
    },
  })
  .get('/repos/:template_owner/:template_repo/pulls/:index/merge-queue', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetPullRequestMergeQueueEntryParams,
    response: { 200: 'MergeQueueEntry', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get the merge queue entry of a pull request',
      operationId: 'repoGetPullRequestMergeQueueEntry',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/pulls/:index/merge-queue',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoAddPullRequestToMergeQueueParams,
      body: 'AddToMergeQueueOption',
      response: { 200: 'MergeQueueEntry', 201: 'MergeQueueEntry', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Add a pull request to the merge queue of its base branch',
        operationId: 'repoAddPullRequestToMergeQueue',
      },
    },
  )
  .delete('/repos/:template_owner/:template_repo/pulls/:index/merge-queue', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoRemovePullRequestFromMergeQueueParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Remove a pull request from the merge queue',
      operationId: 'repoRemovePullRequestFromMergeQueue',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/pulls/:index/requested_reviewers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoCreatePullReviewRequestsParams,
      body: 'PullReviewRequestOptions',
      response: { 201: ReposModel.repoCreatePullReviewRequestsResponse201, default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'create review requests for a pull request',
        operationId: 'repoCreatePullReviewRequests',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/pulls/:index/requested_reviewers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoDeletePullReviewRequestsParams,
      body: 'PullReviewRequestOptions',
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'cancel review requests for a pull request',
        operationId: 'repoDeletePullReviewRequests',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/pulls/:index/reviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListPullReviewsParams,
    query: ReposModel.repoListPullReviewsQuery,
    response: { 200: ReposModel.repoListPullReviewsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'List all reviews for a pull request',
      operationId: 'repoListPullReviews',
    },
  })
  .post('/repos/:template_owner/:template_repo/pulls/:index/reviews', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreatePullReviewParams,
    body: 'CreatePullReviewOptions',
    response: { 200: 'PullReview', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a review to a pull request',
      operationId: 'repoCreatePullReview',
    },
  })
  .get('/repos/:template_owner/:template_repo/pulls/:index/reviews/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetPullReviewParams,
    response: { 200: 'PullReview', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get a specific review for a pull request',
      operationId: 'repoGetPullReview',
    },
  })
  .put('/repos/:template_owner/:template_repo/pulls/:index/reviews/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoUpdatePullReviewParams,
    body: 'UpdatePullReviewOptions',
    response: { 200: 'PullReview', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Update the body of a submitted review',
      operationId: 'repoUpdatePullReview',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/pulls/:index/reviews/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoSubmitPullReviewParams,
      body: 'SubmitPullReviewOptions',
      response: { 200: 'PullReview', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Submit a pending review to a pull request',
        operationId: 'repoSubmitPullReview',
      },
    },
  )
  .delete('/repos/:template_owner/:template_repo/pulls/:index/reviews/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeletePullReviewParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a specific review from a pull request',
      operationId: 'repoDeletePullReview',
    },
  })
  .get(
    '/repos/:template_owner/:template_repo/pulls/:index/reviews/:id/comments',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoGetPullReviewCommentsParams,
      response: { 200: ReposModel.repoGetPullReviewCommentsResponse200, default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Get a specific review for a pull request',
        operationId: 'repoGetPullReviewComments',
      },
    },
  )
  .post(
    '/repos/:template_owner/:template_repo/pulls/:index/reviews/:id/dismissals',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoDismissPullReviewParams,
      body: 'DismissPullReviewOptions',
      response: { 200: 'PullReview', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Dismiss a review for a pull request',
        operationId: 'repoDismissPullReview',
      },
    },
  )
  .post(
    '/repos/:template_owner/:template_repo/pulls/:index/reviews/:id/undismissals',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoUnDismissPullReviewParams,
      response: { 200: 'PullReview', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Cancel to dismiss a review for a pull request',
        operationId: 'repoUnDismissPullReview',
      },
    },
  )
  .post('/repos/:template_owner/:template_repo/pulls/:index/update', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoUpdatePullRequestParams,
    query: ReposModel.repoUpdatePullRequestQuery,
    response: { 200: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "Merge PR's baseBranch into headBranch",
      operationId: 'repoUpdatePullRequest',
    },
  })
  .get('/repos/:template_owner/:template_repo/push_mirrors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListPushMirrorsParams,
    query: ReposModel.repoListPushMirrorsQuery,
    response: { 200: ReposModel.repoListPushMirrorsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get all push mirrors of the repository',
      operationId: 'repoListPushMirrors',
    },
  })
  .post('/repos/:template_owner/:template_repo/push_mirrors', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoAddPushMirrorParams,
    body: 'CreatePushMirrorOption',
    response: { 200: 'PushMirror', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'add a push mirror to the repository',
      operationId: 'repoAddPushMirror',
    },
  })
  .post('/repos/:template_owner/:template_repo/push_mirrors-sync', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoPushMirrorSyncParams,
    response: { 200: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Sync all push mirrored repository',
      operationId: 'repoPushMirrorSync',
    },
  })
  .get('/repos/:template_owner/:template_repo/push_mirrors/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetPushMirrorByRemoteNameParams,
    response: { 200: 'PushMirror', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get push mirror of the repository by remoteName',
      operationId: 'repoGetPushMirrorByRemoteName',
    },
  })
  .delete('/repos/:template_owner/:template_repo/push_mirrors/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeletePushMirrorParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'deletes a push mirror from a repository by remoteName',
      operationId: 'repoDeletePushMirror',
    },
  })
  .get('/repos/:template_owner/:template_repo/raw/:filepath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetRawFileParams,
    query: ReposModel.repoGetRawFileQuery,
    response: { 200: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get a file from a repository',
      operationId: 'repoGetRawFile',
    },
  })
  .get('/repos/:template_owner/:template_repo/releases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListReleasesParams,
    query: ReposModel.repoListReleasesQuery,
    response: { 200: ReposModel.repoListReleasesResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repo's releases",
      operationId: 'repoListReleases',
    },
  })
  .post('/repos/:template_owner/:template_repo/releases', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateReleaseParams,
    body: 'CreateReleaseOption',
    response: { 201: 'Release', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Create a release', operationId: 'repoCreateRelease' },
  })
  .get('/repos/:template_owner/:template_repo/releases/latest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetLatestReleaseParams,
    response: { 200: 'Release', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary:
        'Gets the release set as latest, else the most recent non-prerelease, non-draft release of a repository by created_at',
      operationId: 'repoGetLatestRelease',
    },
  })
  .get('/repos/:template_owner/:template_repo/releases/tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetReleaseByTagParams,
    response: { 200: 'Release', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get a release by tag name',
      operationId: 'repoGetReleaseByTag',
    },
  })
  .delete('/repos/:template_owner/:template_repo/releases/tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteReleaseByTagParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a release by tag name',
      operationId: 'repoDeleteReleaseByTag',
    },
  })
  .get('/repos/:template_owner/:template_repo/releases/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetReleaseParams,
    response: { 200: 'Release', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Get a release', operationId: 'repoGetRelease' },
  })
  .delete('/repos/:template_owner/:template_repo/releases/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteReleaseParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Delete a release', operationId: 'repoDeleteRelease' },
  })
  .patch('/repos/:template_owner/:template_repo/releases/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoEditReleaseParams,
    body: 'EditReleaseOption',
    response: { 200: 'Release', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Update a release', operationId: 'repoEditRelease' },
  })
  .get('/repos/:template_owner/:template_repo/releases/:id/assets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListReleaseAttachmentsParams,
    response: { 200: ReposModel.repoListReleaseAttachmentsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List release's attachments",
      operationId: 'repoListReleaseAttachments',
    },
  })
  .post(
    '/repos/:template_owner/:template_repo/releases/:id/assets',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoCreateReleaseAttachmentParams,
      query: ReposModel.repoCreateReleaseAttachmentQuery,
      body: ReposModel.repoCreateReleaseAttachmentBody,
      response: { 201: 'Attachment', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Create a release attachment',
        operationId: 'repoCreateReleaseAttachment',
      },
    },
  )
  .get(
    '/repos/:template_owner/:template_repo/releases/:id/assets/:attachment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoGetReleaseAttachmentParams,
      response: { 200: 'Attachment', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Get a release attachment',
        operationId: 'repoGetReleaseAttachment',
      },
    },
  )
  .delete(
    '/repos/:template_owner/:template_repo/releases/:id/assets/:attachment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoDeleteReleaseAttachmentParams,
      response: { 204: t.Void(), default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Delete a release attachment',
        operationId: 'repoDeleteReleaseAttachment',
      },
    },
  )
  .patch(
    '/repos/:template_owner/:template_repo/releases/:id/assets/:attachment_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoEditReleaseAttachmentParams,
      body: 'EditAttachmentOptions',
      response: { 201: 'Attachment', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Edit a release attachment',
        operationId: 'repoEditReleaseAttachment',
      },
    },
  )
  .get('/repos/:template_owner/:template_repo/reviewers', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetReviewersParams,
    response: { 200: ReposModel.repoGetReviewersResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Return all users that can be requested to review in this repo',
      operationId: 'repoGetReviewers',
    },
  })
  .get('/repos/:template_owner/:template_repo/signing-key.gpg', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoSigningKeyParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['repository'],
      summary: 'Get signing-key.gpg for given repository',
      operationId: 'repoSigningKey',
    },
  })
  .get('/repos/:template_owner/:template_repo/signing-key.pub', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoSigningKeySSHParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['repository'],
      summary: 'Get signing-key.pub for given repository',
      operationId: 'repoSigningKeySSH',
    },
  })
  .get('/repos/:template_owner/:template_repo/stargazers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListStargazersParams,
    query: ReposModel.repoListStargazersQuery,
    response: { 200: ReposModel.repoListStargazersResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repo's stargazers",
      operationId: 'repoListStargazers',
    },
  })
  .get('/repos/:template_owner/:template_repo/statuses/:sha', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListStatusesParams,
    query: ReposModel.repoListStatusesQuery,
    response: { 200: ReposModel.repoListStatusesResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "Get a commit's statuses",
      operationId: 'repoListStatuses',
    },
  })
  .post('/repos/:template_owner/:template_repo/statuses/:sha', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateStatusParams,
    body: 'CreateStatusOption',
    response: { 201: 'CommitStatus', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a commit status',
      operationId: 'repoCreateStatus',
    },
  })
  .get('/repos/:template_owner/:template_repo/subscribers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListSubscribersParams,
    query: ReposModel.repoListSubscribersQuery,
    response: { 200: ReposModel.repoListSubscribersResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repo's watchers",
      operationId: 'repoListSubscribers',
    },
  })
  .get('/repos/:template_owner/:template_repo/subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.userCurrentCheckSubscriptionParams,
    response: { 200: 'WatchInfo', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Check if the current user is watching a repo',
      operationId: 'userCurrentCheckSubscription',
    },
  })
  .put('/repos/:template_owner/:template_repo/subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.userCurrentPutSubscriptionParams,
    response: { 200: 'WatchInfo', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Watch a repo',
      operationId: 'userCurrentPutSubscription',
    },
  })
  .delete('/repos/:template_owner/:template_repo/subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.userCurrentDeleteSubscriptionParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Unwatch a repo',
      operationId: 'userCurrentDeleteSubscription',
    },
  })
  .get('/repos/:template_owner/:template_repo/tag_protections', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListTagProtectionParams,
    response: { 200: ReposModel.repoListTagProtectionResponse200 },
    detail: {
      tags: ['repository'],
      summary: 'List tag protections for a repository',
      operationId: 'repoListTagProtection',
    },
  })
  .post('/repos/:template_owner/:template_repo/tag_protections', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateTagProtectionParams,
    body: 'CreateTagProtectionOption',
    response: { 201: 'TagProtection', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a tag protections for a repository',
      operationId: 'repoCreateTagProtection',
    },
  })
  .get('/repos/:template_owner/:template_repo/tag_protections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetTagProtectionParams,
    response: { 200: 'TagProtection', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get a specific tag protection for the repository',
      operationId: 'repoGetTagProtection',
    },
  })
  .delete('/repos/:template_owner/:template_repo/tag_protections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteTagProtectionParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a specific tag protection for the repository',
      operationId: 'repoDeleteTagProtection',
    },
  })
  .patch('/repos/:template_owner/:template_repo/tag_protections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoEditTagProtectionParams,
    body: 'EditTagProtectionOption',
    response: { 200: 'TagProtection', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Edit a tag protections for a repository. Only fields that are set will be changed',
      operationId: 'repoEditTagProtection',
    },
  })
  .get('/repos/:template_owner/:template_repo/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListTagsParams,
    query: ReposModel.repoListTagsQuery,
    response: { 200: ReposModel.repoListTagsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repository's tags",
      operationId: 'repoListTags',
    },
  })
  .post('/repos/:template_owner/:template_repo/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateTagParams,
    body: 'CreateTagOption',
    response: { 200: 'Tag', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a new git tag in a repository',
      operationId: 'repoCreateTag',
    },
  })
  .get('/repos/:template_owner/:template_repo/tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetTagParams,
    response: { 200: 'Tag', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get the tag of a repository by tag name',
      operationId: 'repoGetTag',
    },
  })
  .delete('/repos/:template_owner/:template_repo/tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteTagParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "Delete a repository's tag by name",
      operationId: 'repoDeleteTag',
    },
  })
  .get('/repos/:template_owner/:template_repo/teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListTeamsParams,
    response: { 200: ReposModel.repoListTeamsResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repository's teams",
      operationId: 'repoListTeams',
    },
  })
  .get('/repos/:template_owner/:template_repo/teams/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCheckTeamParams,
    response: { 200: 'Team', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Check if a team is assigned to a repository',
      operationId: 'repoCheckTeam',
    },
  })
  .put('/repos/:template_owner/:template_repo/teams/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoAddTeamParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Add a team to a repository',
      operationId: 'repoAddTeam',
    },
  })
  .delete('/repos/:template_owner/:template_repo/teams/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteTeamParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a team from a repository',
      operationId: 'repoDeleteTeam',
    },
  })
  .get('/repos/:template_owner/:template_repo/times', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoTrackedTimesParams,
    query: ReposModel.repoTrackedTimesQuery,
    response: { 200: ReposModel.repoTrackedTimesResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a repo's tracked times",
      operationId: 'repoTrackedTimes',
    },
  })
  .get('/repos/:template_owner/:template_repo/times/:user', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.userTrackedTimesParams,
    response: { 200: ReposModel.userTrackedTimesResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: "List a user's tracked times in a repo",
      operationId: 'userTrackedTimes',
    },
  })
  .get('/repos/:template_owner/:template_repo/topics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoListTopicsParams,
    query: ReposModel.repoListTopicsQuery,
    response: { 200: 'TopicName', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get list of topics that a repository has',
      operationId: 'repoListTopics',
    },
  })
  .put('/repos/:template_owner/:template_repo/topics', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoUpdateTopicsParams,
    body: 'RepoTopicOptions',
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Replace list of topics for a repository',
      operationId: 'repoUpdateTopics',
    },
  })
  .put('/repos/:template_owner/:template_repo/topics/:topic', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoAddTopicParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Add a topic to a repository',
      operationId: 'repoAddTopic',
    },
  })
  .delete('/repos/:template_owner/:template_repo/topics/:topic', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteTopicParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a topic from a repository',
      operationId: 'repoDeleteTopic',
    },
  })
  .post('/repos/:template_owner/:template_repo/transfer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoTransferParams,
    body: 'TransferRepoOption',
    response: { 202: 'Repository', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Transfer a repo ownership',
      operationId: 'repoTransfer',
    },
  })
  .post('/repos/:template_owner/:template_repo/transfer/accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.acceptRepoTransferParams,
    response: { 202: 'Repository', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Accept a repo transfer',
      operationId: 'acceptRepoTransfer',
    },
  })
  .post('/repos/:template_owner/:template_repo/transfer/reject', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.rejectRepoTransferParams,
    response: { 200: 'Repository', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Reject a repo transfer',
      operationId: 'rejectRepoTransfer',
    },
  })
  .post('/repos/:template_owner/:template_repo/wiki/new', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoCreateWikiPageParams,
    body: 'CreateWikiPageOptions',
    response: { 201: 'WikiPage', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a wiki page',
      operationId: 'repoCreateWikiPage',
    },
  })
  .get('/repos/:template_owner/:template_repo/wiki/page/:pageName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetWikiPageParams,
    response: { 200: 'WikiPage', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Get a wiki page', operationId: 'repoGetWikiPage' },
  })
  .delete('/repos/:template_owner/:template_repo/wiki/page/:pageName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoDeleteWikiPageParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Delete a wiki page',
      operationId: 'repoDeleteWikiPage',
    },
  })
  .patch('/repos/:template_owner/:template_repo/wiki/page/:pageName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoEditWikiPageParams,
    body: 'CreateWikiPageOptions',
    response: { 200: 'WikiPage', default: 'APIError' },
    detail: { tags: ['repository'], summary: 'Edit a wiki page', operationId: 'repoEditWikiPage' },
  })
  .get('/repos/:template_owner/:template_repo/wiki/pages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReposModel.repoGetWikiPagesParams,
    query: ReposModel.repoGetWikiPagesQuery,
    response: { 200: ReposModel.repoGetWikiPagesResponse200, default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Get all wiki pages',
      operationId: 'repoGetWikiPages',
    },
  })
  .get(
    '/repos/:template_owner/:template_repo/wiki/revisions/:pageName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ReposModel.repoGetWikiPageRevisionsParams,
      query: ReposModel.repoGetWikiPageRevisionsQuery,
      response: { 200: 'WikiCommitList', default: 'APIError' },
      detail: {
        tags: ['repository'],
        summary: 'Get revisions of a wiki page',
        operationId: 'repoGetWikiPageRevisions',
      },
    },
  )
  .post('/repos/:template_owner/:template_repo/generate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReposModel.generateRepoParams,
    body: 'GenerateRepoOption',
    response: { 201: 'Repository', default: 'APIError' },
    detail: {
      tags: ['repository'],
      summary: 'Create a repository using a template',
      operationId: 'generateRepo',
    },
  })
