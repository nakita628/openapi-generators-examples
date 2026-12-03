import { Hono } from 'hono'
import {
  getRepositoriesWorkspaceHandler,
  getRepositoriesWorkspaceRepoSlugHandler,
  putRepositoriesWorkspaceRepoSlugHandler,
  postRepositoriesWorkspaceRepoSlugHandler,
  deleteRepositoriesWorkspaceRepoSlugHandler,
  getRepositoriesWorkspaceRepoSlugBranchRestrictionsHandler,
  postRepositoriesWorkspaceRepoSlugBranchRestrictionsHandler,
  getRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler,
  putRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler,
  deleteRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler,
  getRepositoriesWorkspaceRepoSlugBranchingModelHandler,
  getRepositoriesWorkspaceRepoSlugBranchingModelSettingsHandler,
  putRepositoriesWorkspaceRepoSlugBranchingModelSettingsHandler,
  getRepositoriesWorkspaceRepoSlugCommitCommitHandler,
  postRepositoriesWorkspaceRepoSlugCommitCommitApproveHandler,
  deleteRepositoriesWorkspaceRepoSlugCommitCommitApproveHandler,
  getRepositoriesWorkspaceRepoSlugCommitCommitCommentsHandler,
  postRepositoriesWorkspaceRepoSlugCommitCommitCommentsHandler,
  getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler,
  putRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler,
  deleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler,
  getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler,
  putRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler,
  deleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler,
  getRepositoriesWorkspaceRepoSlugCommitCommitPullrequestsHandler,
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsHandler,
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler,
  putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler,
  deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler,
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsHandler,
  postRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsHandler,
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler,
  putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler,
  deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler,
  getRepositoriesWorkspaceRepoSlugCommitCommitStatusesHandler,
  postRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildHandler,
  getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyHandler,
  putRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyHandler,
  getRepositoriesWorkspaceRepoSlugCommitsHandler,
  postRepositoriesWorkspaceRepoSlugCommitsHandler,
  getRepositoriesWorkspaceRepoSlugCommitsRevisionHandler,
  postRepositoriesWorkspaceRepoSlugCommitsRevisionHandler,
  getRepositoriesWorkspaceRepoSlugDefaultReviewersHandler,
  getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler,
  putRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler,
  deleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler,
  getRepositoriesWorkspaceRepoSlugDeployKeysHandler,
  postRepositoriesWorkspaceRepoSlugDeployKeysHandler,
  getRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler,
  putRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler,
  deleteRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler,
  getRepositoriesWorkspaceRepoSlugDeploymentsHandler,
  getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuidHandler,
  getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesHandler,
  postRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesHandler,
  putRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidHandler,
  deleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidHandler,
  getRepositoriesWorkspaceRepoSlugDiffSpecHandler,
  getRepositoriesWorkspaceRepoSlugDiffstatSpecHandler,
  getRepositoriesWorkspaceRepoSlugDownloadsHandler,
  postRepositoriesWorkspaceRepoSlugDownloadsHandler,
  getRepositoriesWorkspaceRepoSlugDownloadsFilenameHandler,
  deleteRepositoriesWorkspaceRepoSlugDownloadsFilenameHandler,
  getRepositoriesWorkspaceRepoSlugEffectiveBranchingModelHandler,
  getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewersHandler,
  getRepositoriesWorkspaceRepoSlugEnvironmentsHandler,
  postRepositoriesWorkspaceRepoSlugEnvironmentsHandler,
  getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidHandler,
  deleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidHandler,
  postRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChangesHandler,
  getRepositoriesWorkspaceRepoSlugFileConflictsSpecHandler,
  getRepositoriesWorkspaceRepoSlugFilehistoryCommitPathHandler,
  getRepositoriesWorkspaceRepoSlugForksHandler,
  postRepositoriesWorkspaceRepoSlugForksHandler,
  getRepositoriesWorkspaceRepoSlugHooksHandler,
  postRepositoriesWorkspaceRepoSlugHooksHandler,
  getRepositoriesWorkspaceRepoSlugHooksUidHandler,
  putRepositoriesWorkspaceRepoSlugHooksUidHandler,
  deleteRepositoriesWorkspaceRepoSlugHooksUidHandler,
  getRepositoriesWorkspaceRepoSlugMergeBaseRevspecHandler,
  getRepositoriesWorkspaceRepoSlugMergeQueuesHandler,
  getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidHandler,
  getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueueHandler,
  getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdHandler,
  deleteRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdHandler,
  getRepositoriesWorkspaceRepoSlugOverrideSettingsHandler,
  putRepositoriesWorkspaceRepoSlugOverrideSettingsHandler,
  getRepositoriesWorkspaceRepoSlugPatchSpecHandler,
  getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsHandler,
  getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler,
  putRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler,
  deleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler,
  getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersHandler,
  getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler,
  putRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler,
  deleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesHandler,
  postRepositoriesWorkspaceRepoSlugPipelinesHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesHandler,
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesHandler,
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUriHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersHandler,
  postRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidHandler,
  putRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidHandler,
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuidHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasonsHandler,
  postRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipelineHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigHandler,
  putRepositoriesWorkspaceRepoSlugPipelinesConfigHandler,
  putRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumberHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesHandler,
  postRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler,
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler,
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutionsHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler,
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler,
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsHandler,
  postRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler,
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler,
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesHandler,
  postRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesHandler,
  getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler,
  putRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler,
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler,
  getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler,
  putRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler,
  deleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsHandler,
  postRepositoriesWorkspaceRepoSlugPullrequestsHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsActivityHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdHandler,
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivityHandler,
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveHandler,
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsHandler,
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler,
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler,
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler,
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveHandler,
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommitsHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdConflictsHandler,
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDeclineHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstatHandler,
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskIdHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeabilityChecksHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatchHandler,
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesHandler,
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatusesHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksHandler,
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdHandler,
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdHandler,
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdHandler,
  getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler,
  putRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler,
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler,
  getRepositoriesWorkspaceRepoSlugRefsHandler,
  getRepositoriesWorkspaceRepoSlugRefsBranchesHandler,
  postRepositoriesWorkspaceRepoSlugRefsBranchesHandler,
  getRepositoriesWorkspaceRepoSlugRefsBranchesNameHandler,
  deleteRepositoriesWorkspaceRepoSlugRefsBranchesNameHandler,
  getRepositoriesWorkspaceRepoSlugRefsTagsHandler,
  postRepositoriesWorkspaceRepoSlugRefsTagsHandler,
  getRepositoriesWorkspaceRepoSlugRefsTagsNameHandler,
  deleteRepositoriesWorkspaceRepoSlugRefsTagsNameHandler,
  getRepositoriesWorkspaceRepoSlugSrcHandler,
  postRepositoriesWorkspaceRepoSlugSrcHandler,
  getRepositoriesWorkspaceRepoSlugSrcCommitPathHandler,
  getRepositoriesWorkspaceRepoSlugWatchersHandler,
} from '../routes'

export const repositoriesHandler = new Hono()
  .get(
    '/repositories/:workspace',
    getRepositoriesWorkspaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug',
    getRepositoriesWorkspaceRepoSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug',
    putRepositoriesWorkspaceRepoSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug',
    postRepositoriesWorkspaceRepoSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:workspace/:repo_slug',
    deleteRepositoriesWorkspaceRepoSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    getRepositoriesWorkspaceRepoSlugBranchRestrictionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    postRepositoriesWorkspaceRepoSlugBranchRestrictionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    getRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    putRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    deleteRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model',
    getRepositoriesWorkspaceRepoSlugBranchingModelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    getRepositoriesWorkspaceRepoSlugBranchingModelSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    putRepositoriesWorkspaceRepoSlugBranchingModelSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit',
    getRepositoriesWorkspaceRepoSlugCommitCommitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    postRepositoriesWorkspaceRepoSlugCommitCommitApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    deleteRepositoriesWorkspaceRepoSlugCommitCommitApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    getRepositoriesWorkspaceRepoSlugCommitCommitCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    postRepositoriesWorkspaceRepoSlugCommitCommitCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    putRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    deleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    putRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    deleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/pullrequests',
    getRepositoriesWorkspaceRepoSlugCommitCommitPullrequestsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports',
    getRepositoriesWorkspaceRepoSlugCommitCommitReportsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    postRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses',
    getRepositoriesWorkspaceRepoSlugCommitCommitStatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build',
    postRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    putRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits',
    getRepositoriesWorkspaceRepoSlugCommitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits',
    postRepositoriesWorkspaceRepoSlugCommitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    getRepositoriesWorkspaceRepoSlugCommitsRevisionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    postRepositoriesWorkspaceRepoSlugCommitsRevisionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers',
    getRepositoriesWorkspaceRepoSlugDefaultReviewersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    putRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    deleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    getRepositoriesWorkspaceRepoSlugDeployKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    postRepositoriesWorkspaceRepoSlugDeployKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    getRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    putRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    deleteRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments',
    getRepositoriesWorkspaceRepoSlugDeploymentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments/:deployment_uuid',
    getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    postRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    putRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    deleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/diff/:spec',
    getRepositoriesWorkspaceRepoSlugDiffSpecHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/diffstat/:spec',
    getRepositoriesWorkspaceRepoSlugDiffstatSpecHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads',
    getRepositoriesWorkspaceRepoSlugDownloadsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/downloads',
    postRepositoriesWorkspaceRepoSlugDownloadsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    getRepositoriesWorkspaceRepoSlugDownloadsFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    deleteRepositoriesWorkspaceRepoSlugDownloadsFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-branching-model',
    getRepositoriesWorkspaceRepoSlugEffectiveBranchingModelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-default-reviewers',
    getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments',
    getRepositoriesWorkspaceRepoSlugEnvironmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments',
    postRepositoriesWorkspaceRepoSlugEnvironmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    deleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid/changes',
    postRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChangesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/file-conflicts/:spec',
    getRepositoriesWorkspaceRepoSlugFileConflictsSpecHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/filehistory/:commit/:path',
    getRepositoriesWorkspaceRepoSlugFilehistoryCommitPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/forks',
    getRepositoriesWorkspaceRepoSlugForksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/forks',
    postRepositoriesWorkspaceRepoSlugForksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks',
    getRepositoriesWorkspaceRepoSlugHooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/hooks',
    postRepositoriesWorkspaceRepoSlugHooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    getRepositoriesWorkspaceRepoSlugHooksUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    putRepositoriesWorkspaceRepoSlugHooksUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    deleteRepositoriesWorkspaceRepoSlugHooksUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-base/:revspec',
    getRepositoriesWorkspaceRepoSlugMergeBaseRevspecHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues',
    getRepositoriesWorkspaceRepoSlugMergeQueuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid',
    getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue',
    getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueueHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    deleteRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/override-settings',
    getRepositoriesWorkspaceRepoSlugOverrideSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/override-settings',
    putRepositoriesWorkspaceRepoSlugOverrideSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/patch/:spec',
    getRepositoriesWorkspaceRepoSlugPatchSpecHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups',
    getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    putRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    deleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users',
    getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    putRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    deleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines',
    getRepositoriesWorkspaceRepoSlugPipelinesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines',
    postRepositoriesWorkspaceRepoSlugPipelinesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid',
    deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid/content-uri',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUriHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    postRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    putRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    deleteRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid',
    getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps',
    getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid',
    getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/log',
    getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/logs/:log_uuid',
    getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports',
    getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases',
    getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases/:test_case_uuid/test_case_reasons',
    getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasonsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/stopPipeline',
    postRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipelineHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    putRepositoriesWorkspaceRepoSlugPipelinesConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/build_number',
    putRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumberHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    postRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    putRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid/executions',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    postRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    postRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    putRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    deleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    putRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    deleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests',
    getRepositoriesWorkspaceRepoSlugPullrequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests',
    postRepositoriesWorkspaceRepoSlugPullrequestsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/activity',
    getRepositoriesWorkspaceRepoSlugPullrequestsActivityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/activity',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivityHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolveHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/commits',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommitsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/conflicts',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdConflictsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/decline',
    postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDeclineHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diff',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diffstat',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstatHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge',
    postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge/task-status/:task_id',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/mergeability/checks',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeabilityChecksHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/patch',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatchHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/statuses',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatusesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks',
    postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    putRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    deleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs',
    getRepositoriesWorkspaceRepoSlugRefsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches',
    getRepositoriesWorkspaceRepoSlugRefsBranchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/branches',
    postRepositoriesWorkspaceRepoSlugRefsBranchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    getRepositoriesWorkspaceRepoSlugRefsBranchesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    deleteRepositoriesWorkspaceRepoSlugRefsBranchesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags',
    getRepositoriesWorkspaceRepoSlugRefsTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/tags',
    postRepositoriesWorkspaceRepoSlugRefsTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    getRepositoriesWorkspaceRepoSlugRefsTagsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    deleteRepositoriesWorkspaceRepoSlugRefsTagsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/src',
    getRepositoriesWorkspaceRepoSlugSrcHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:workspace/:repo_slug/src',
    postRepositoriesWorkspaceRepoSlugSrcHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/src/:commit/:path',
    getRepositoriesWorkspaceRepoSlugSrcCommitPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:workspace/:repo_slug/watchers',
    getRepositoriesWorkspaceRepoSlugWatchersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
