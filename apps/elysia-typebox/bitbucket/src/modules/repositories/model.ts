import { t, type UnwrapSchema } from 'elysia'
import { ReportAnnotationSchema } from '../../components/schemas'

export const RepositoriesModel = {
  getRepositoriesByWorkspaceParams: t.Object({ workspace: t.String() }),
  getRepositoriesByWorkspaceQuery: t.Object({
    role: t.Optional(
      t.UnionEnum(['admin', 'contributor', 'member', 'owner'], { default: undefined }),
    ),
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getRepositoriesByWorkspaceByRepo_slugParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugQuery: t.Object({ redirect_to: t.Optional(t.String()) }),
  getRepositoriesByWorkspaceByRepo_slugBranchRestrictionsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugBranchRestrictionsQuery: t.Object({
    kind: t.Optional(t.String()),
    pattern: t.Optional(t.String()),
  }),
  postRepositoriesByWorkspaceByRepo_slugBranchRestrictionsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugBranchRestrictionsByIdParams: t.Object({
    id: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugBranchRestrictionsByIdParams: t.Object({
    id: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugBranchRestrictionsByIdParams: t.Object({
    id: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugBranchingModelParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugBranchingModelSettingsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugBranchingModelSettingsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugCommitByCommitParams: t.Object({
    commit: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugCommitByCommitApproveParams: t.Object({
    commit: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugCommitByCommitApproveParams: t.Object({
    commit: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugCommitByCommitCommentsParams: t.Object({
    commit: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugCommitByCommitCommentsQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  postRepositoriesByWorkspaceByRepo_slugCommitByCommitCommentsParams: t.Object({
    commit: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugCommitByCommitCommentsByComment_idParams: t.Object({
    comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    commit: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugCommitByCommitCommentsByComment_idParams: t.Object({
    comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    commit: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugCommitByCommitCommentsByComment_idParams: t.Object({
    comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    commit: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getCommitHostedPropertyValueParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  updateCommitHostedPropertyValueParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  deleteCommitHostedPropertyValueParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  getPullrequestsForCommitParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
  }),
  getPullrequestsForCommitQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pagelen: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 30 }),
    ),
  }),
  getReportsForCommitParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
  }),
  getReportParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
    reportId: t.String(),
  }),
  createOrUpdateReportParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
    reportId: t.String(),
  }),
  deleteReportParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
    reportId: t.String(),
  }),
  getAnnotationsForReportParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
    reportId: t.String(),
  }),
  bulkCreateOrUpdateAnnotationsParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
    reportId: t.String(),
  }),
  bulkCreateOrUpdateAnnotationsBody: t.Array(ReportAnnotationSchema, {
    minItems: 1,
    maxItems: 100,
  }),
  bulkCreateOrUpdateAnnotationsResponse200: t.Array(ReportAnnotationSchema),
  getAnnotationParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
    reportId: t.String(),
    annotationId: t.String(),
  }),
  createOrUpdateAnnotationParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
    reportId: t.String(),
    annotationId: t.String(),
  }),
  deleteAnnotationParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    commit: t.String(),
    reportId: t.String(),
    annotationId: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugCommitByCommitStatusesParams: t.Object({
    commit: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugCommitByCommitStatusesQuery: t.Object({
    refname: t.Optional(t.String()),
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  postRepositoriesByWorkspaceByRepo_slugCommitByCommitStatusesBuildParams: t.Object({
    commit: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugCommitByCommitStatusesBuildByKeyParams: t.Object({
    commit: t.String(),
    key: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugCommitByCommitStatusesBuildByKeyParams: t.Object({
    commit: t.String(),
    key: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugCommitsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugCommitsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugCommitsByRevisionParams: t.Object({
    repo_slug: t.String(),
    revision: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugCommitsByRevisionParams: t.Object({
    repo_slug: t.String(),
    revision: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugDefaultReviewersParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugDefaultReviewersByTarget_usernameParams: t.Object({
    repo_slug: t.String(),
    target_username: t.String(),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugDefaultReviewersByTarget_usernameParams: t.Object({
    repo_slug: t.String(),
    target_username: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugDefaultReviewersByTarget_usernameParams: t.Object({
    repo_slug: t.String(),
    target_username: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugDeployKeysParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugDeployKeysParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugDeployKeysByKey_idParams: t.Object({
    key_id: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugDeployKeysByKey_idParams: t.Object({
    key_id: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugDeployKeysByKey_idParams: t.Object({
    key_id: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getDeploymentsForRepositoryParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  getDeploymentForRepositoryParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    deployment_uuid: t.String(),
  }),
  getDeploymentVariablesParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    environment_uuid: t.String(),
  }),
  createDeploymentVariableParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    environment_uuid: t.String(),
  }),
  updateDeploymentVariableParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    environment_uuid: t.String(),
    variable_uuid: t.String(),
  }),
  deleteDeploymentVariableParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    environment_uuid: t.String(),
    variable_uuid: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugDiffBySpecParams: t.Object({
    repo_slug: t.String(),
    spec: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugDiffBySpecQuery: t.Object({
    context: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    ignore_whitespace: t.Optional(t.Boolean()),
    binary: t.Optional(t.Boolean()),
    renames: t.Optional(t.Boolean()),
    merge: t.Optional(t.Boolean()),
    topic: t.Optional(t.Boolean()),
  }),
  getRepositoriesByWorkspaceByRepo_slugDiffstatBySpecParams: t.Object({
    repo_slug: t.String(),
    spec: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugDiffstatBySpecQuery: t.Object({
    ignore_whitespace: t.Optional(t.Boolean()),
    merge: t.Optional(t.Boolean()),
    path: t.Optional(t.String()),
    renames: t.Optional(t.Boolean()),
    topic: t.Optional(t.Boolean()),
  }),
  getRepositoriesByWorkspaceByRepo_slugDownloadsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugDownloadsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugDownloadsByFilenameParams: t.Object({
    filename: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugDownloadsByFilenameParams: t.Object({
    filename: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugEffectiveBranchingModelParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugEffectiveDefaultReviewersParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getEnvironmentsForRepositoryParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  createEnvironmentParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  getEnvironmentForRepositoryParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    environment_uuid: t.String(),
  }),
  deleteEnvironmentForRepositoryParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    environment_uuid: t.String(),
  }),
  updateEnvironmentForRepositoryParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    environment_uuid: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugFileConflictsBySpecParams: t.Object({
    repo_slug: t.String(),
    spec: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugFilehistoryByCommitByPathParams: t.Object({
    commit: t.String(),
    path: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugFilehistoryByCommitByPathQuery: t.Object({
    renames: t.Optional(t.String()),
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getRepositoriesByWorkspaceByRepo_slugForksParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugForksQuery: t.Object({
    role: t.Optional(
      t.UnionEnum(['admin', 'contributor', 'member', 'owner'], { default: undefined }),
    ),
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  postRepositoriesByWorkspaceByRepo_slugForksParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  list_repository_hooksParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  create_repository_hookParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  get_repository_hookParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    uid: t.String(),
  }),
  update_repository_hookParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    uid: t.String(),
  }),
  delete_repository_hookParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    uid: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugMergeBaseByRevspecParams: t.Object({
    repo_slug: t.String(),
    revspec: t.String(),
    workspace: t.String(),
  }),
  listMergeQueuesParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  listMergeQueuesQuery: t.Object({
    target_branch: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    pagelen: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
  }),
  getMergeQueueParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    merge_queue_uuid: t.String({ format: 'uuid' }),
  }),
  listMergeQueuePullRequestsParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    merge_queue_uuid: t.String({ format: 'uuid' }),
  }),
  listMergeQueuePullRequestsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    pagelen: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
  }),
  getMergeQueuePullRequestParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    merge_queue_uuid: t.String({ format: 'uuid' }),
    pullrequest_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  removePullRequestFromMergeQueueParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    merge_queue_uuid: t.String({ format: 'uuid' }),
    pullrequest_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getRepositoriesByWorkspaceByRepo_slugOverrideSettingsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugOverrideSettingsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPatchBySpecParams: t.Object({
    repo_slug: t.String(),
    spec: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPermissionsConfigGroupsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPermissionsConfigGroupsByGroup_slugParams: t.Object({
    group_slug: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugPermissionsConfigGroupsByGroup_slugParams: t.Object({
    group_slug: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugPermissionsConfigGroupsByGroup_slugParams: t.Object({
    group_slug: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPermissionsConfigUsersParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPermissionsConfigUsersBySelected_user_idParams: t.Object({
    repo_slug: t.String(),
    selected_user_id: t.String(),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugPermissionsConfigUsersBySelected_user_idParams: t.Object({
    repo_slug: t.String(),
    selected_user_id: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugPermissionsConfigUsersBySelected_user_idParams: t.Object({
    repo_slug: t.String(),
    selected_user_id: t.String(),
    workspace: t.String(),
  }),
  getPipelinesForRepositoryParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  getPipelinesForRepositoryQuery: t.Object({
    'creator.uuid': t.Optional(t.String({ format: 'uuid' })),
    'target.ref_type': t.Optional(
      t.UnionEnum(['BRANCH', 'TAG', 'ANNOTATED_TAG'], { default: undefined }),
    ),
    'target.ref_name': t.Optional(t.String()),
    'target.branch': t.Optional(t.String()),
    'target.commit.hash': t.Optional(t.String()),
    'target.selector.pattern': t.Optional(t.String()),
    'target.selector.type': t.Optional(
      t.UnionEnum(['BRANCH', 'TAG', 'CUSTOM', 'PULLREQUESTS', 'DEFAULT'], { default: undefined }),
    ),
    created_on: t.Optional(t.Date()),
    trigger_type: t.Optional(
      t.UnionEnum(['PUSH', 'MANUAL', 'SCHEDULED', 'PARENT_STEP'], { default: undefined }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'PARSING',
          'PENDING',
          'PAUSED',
          'HALTED',
          'BUILDING',
          'ERROR',
          'PASSED',
          'FAILED',
          'STOPPED',
          'UNKNOWN',
        ],
        { default: undefined },
      ),
    ),
    sort: t.Optional(
      t.UnionEnum(['creator.uuid', 'created_on', 'run_creation_date'], { default: undefined }),
    ),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    pagelen: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
  }),
  createPipelineForRepositoryParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  createPipelineForRepositoryQuery: t.Object({
    merge_defaults: t.Optional(t.Boolean({ default: false })),
    target_branch_to_create: t.Optional(t.String()),
  }),
  getRepositoryPipelineCachesParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  deleteRepositoryPipelineCachesParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  deleteRepositoryPipelineCachesQuery: t.Object({ name: t.String() }),
  deleteRepositoryPipelineCacheParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    cache_uuid: t.String(),
  }),
  getRepositoryPipelineCacheContentURIParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    cache_uuid: t.String(),
  }),
  getRepositoryRunnersParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  createRepositoryRunnerParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  getRepositoryRunnerParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    runner_uuid: t.String(),
  }),
  updateRepositoryRunnerParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    runner_uuid: t.String(),
  }),
  deleteRepositoryRunnerParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    runner_uuid: t.String(),
  }),
  getPipelineForRepositoryParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pipeline_uuid: t.String(),
  }),
  getPipelineStepsForRepositoryParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pipeline_uuid: t.String(),
  }),
  getPipelineStepForRepositoryParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pipeline_uuid: t.String(),
    step_uuid: t.String(),
  }),
  getPipelineStepLogForRepositoryParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pipeline_uuid: t.String(),
    step_uuid: t.String(),
  }),
  getPipelineContainerLogParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pipeline_uuid: t.String(),
    step_uuid: t.String(),
    log_uuid: t.String(),
  }),
  getPipelineTestReportsParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pipeline_uuid: t.String(),
    step_uuid: t.String(),
  }),
  getPipelineTestReportTestCasesParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pipeline_uuid: t.String(),
    step_uuid: t.String(),
  }),
  getPipelineTestReportTestCaseReasonsParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pipeline_uuid: t.String(),
    step_uuid: t.String(),
    test_case_uuid: t.String(),
  }),
  stopPipelineParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pipeline_uuid: t.String(),
  }),
  getRepositoryPipelineConfigParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  updateRepositoryPipelineConfigParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  updateRepositoryBuildNumberParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  getRepositoryPipelineSchedulesParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  createRepositoryPipelineScheduleParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
  }),
  getRepositoryPipelineScheduleParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    schedule_uuid: t.String(),
  }),
  updateRepositoryPipelineScheduleParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    schedule_uuid: t.String(),
  }),
  deleteRepositoryPipelineScheduleParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    schedule_uuid: t.String(),
  }),
  getRepositoryPipelineScheduleExecutionsParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    schedule_uuid: t.String(),
  }),
  getRepositoryPipelineSshKeyPairParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  updateRepositoryPipelineKeyPairParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  deleteRepositoryPipelineKeyPairParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  getRepositoryPipelineKnownHostsParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  createRepositoryPipelineKnownHostParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
  }),
  getRepositoryPipelineKnownHostParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    known_host_uuid: t.String(),
  }),
  updateRepositoryPipelineKnownHostParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    known_host_uuid: t.String(),
  }),
  deleteRepositoryPipelineKnownHostParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    known_host_uuid: t.String(),
  }),
  getRepositoryPipelineVariablesParams: t.Object({ workspace: t.String(), repo_slug: t.String() }),
  createRepositoryPipelineVariableParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
  }),
  getRepositoryPipelineVariableParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    variable_uuid: t.String(),
  }),
  updateRepositoryPipelineVariableParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    variable_uuid: t.String(),
  }),
  deleteRepositoryPipelineVariableParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    variable_uuid: t.String(),
  }),
  getRepositoryHostedPropertyValueParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  updateRepositoryHostedPropertyValueParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  deleteRepositoryHostedPropertyValueParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsQuery: t.Object({
    state: t.Optional(
      t.UnionEnum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'], { default: undefined }),
    ),
  }),
  postRepositoriesByWorkspaceByRepo_slugPullrequestsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsActivityParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idActivityParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idApproveParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idApproveParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idCommentsParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idCommentsParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idCommentsByComment_idParams:
    t.Object({
      comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      pull_request_id: t.Integer({ maximum: 9007199254740991 }),
      repo_slug: t.String(),
      workspace: t.String(),
    }),
  putRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idCommentsByComment_idParams:
    t.Object({
      comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      pull_request_id: t.Integer({ maximum: 9007199254740991 }),
      repo_slug: t.String(),
      workspace: t.String(),
    }),
  deleteRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idCommentsByComment_idParams:
    t.Object({
      comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      pull_request_id: t.Integer({ maximum: 9007199254740991 }),
      repo_slug: t.String(),
      workspace: t.String(),
    }),
  postRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idCommentsByComment_idResolveParams:
    t.Object({
      comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      pull_request_id: t.Integer({ maximum: 9007199254740991 }),
      repo_slug: t.String(),
      workspace: t.String(),
    }),
  deleteRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idCommentsByComment_idResolveParams:
    t.Object({
      comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      pull_request_id: t.Integer({ maximum: 9007199254740991 }),
      repo_slug: t.String(),
      workspace: t.String(),
    }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idCommitsParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idConflictsParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idDeclineParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idDiffParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idDiffstatParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idMergeParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idMergeQuery: t.Object({
    async: t.Optional(t.Boolean()),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idMergeTaskStatusByTask_idParams:
    t.Object({
      pull_request_id: t.Integer({ maximum: 9007199254740991 }),
      repo_slug: t.String(),
      task_id: t.String(),
      workspace: t.String(),
    }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idMergeabilityChecksParams:
    t.Object({
      pull_request_id: t.Integer({ maximum: 9007199254740991 }),
      repo_slug: t.String(),
      workspace: t.String(),
    }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idMergeabilityChecksQuery:
    t.Object({ q: t.Optional(t.String()) }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idPatchParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idRequestChangesParams: t.Object(
    {
      pull_request_id: t.Integer({ maximum: 9007199254740991 }),
      repo_slug: t.String(),
      workspace: t.String(),
    },
  ),
  deleteRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idRequestChangesParams:
    t.Object({
      pull_request_id: t.Integer({ maximum: 9007199254740991 }),
      repo_slug: t.String(),
      workspace: t.String(),
    }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idStatusesParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idStatusesQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idTasksParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idTasksQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    pagelen: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idTasksParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idTasksByTask_idParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    task_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    workspace: t.String(),
  }),
  putRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idTasksByTask_idParams: t.Object({
    pull_request_id: t.Integer({ maximum: 9007199254740991 }),
    repo_slug: t.String(),
    task_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugPullrequestsByPull_request_idTasksByTask_idParams:
    t.Object({
      pull_request_id: t.Integer({ maximum: 9007199254740991 }),
      repo_slug: t.String(),
      task_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      workspace: t.String(),
    }),
  getPullRequestHostedPropertyValueParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pull_request_id: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  updatePullRequestHostedPropertyValueParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pull_request_id: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  deletePullRequestHostedPropertyValueParams: t.Object({
    workspace: t.String(),
    repo_slug: t.String(),
    pull_request_id: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugRefsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugRefsQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getRepositoriesByWorkspaceByRepo_slugRefsBranchesParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugRefsBranchesQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  postRepositoriesByWorkspaceByRepo_slugRefsBranchesParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugRefsBranchesByNameParams: t.Object({
    name: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugRefsBranchesByNameParams: t.Object({
    name: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugRefsTagsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugRefsTagsQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  postRepositoriesByWorkspaceByRepo_slugRefsTagsParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugRefsTagsByNameParams: t.Object({
    name: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  deleteRepositoriesByWorkspaceByRepo_slugRefsTagsByNameParams: t.Object({
    name: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugSrcParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugSrcQuery: t.Object({
    format: t.Optional(t.Literal('meta')),
  }),
  postRepositoriesByWorkspaceByRepo_slugSrcParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  postRepositoriesByWorkspaceByRepo_slugSrcQuery: t.Object({
    message: t.Optional(t.String()),
    author: t.Optional(t.String()),
    parents: t.Optional(t.String()),
    files: t.Optional(t.String()),
    branch: t.Optional(t.String()),
  }),
  getRepositoriesByWorkspaceByRepo_slugSrcByCommitByPathParams: t.Object({
    commit: t.String(),
    path: t.String(),
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getRepositoriesByWorkspaceByRepo_slugSrcByCommitByPathQuery: t.Object({
    format: t.Optional(t.UnionEnum(['meta', 'rendered'], { default: undefined })),
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    max_depth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getRepositoriesByWorkspaceByRepo_slugWatchersParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
} as const

export type RepositoriesModel = {
  [k in keyof typeof RepositoriesModel]: UnwrapSchema<(typeof RepositoriesModel)[k]>
}
