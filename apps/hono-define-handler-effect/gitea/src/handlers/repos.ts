import { Hono } from 'hono'
import {
  getReposIssuesSearchHandler,
  postReposMigrateHandler,
  getReposSearchHandler,
  getReposOwnerRepoHandler,
  deleteReposOwnerRepoHandler,
  patchReposOwnerRepoHandler,
  getReposOwnerRepoActionsArtifactsHandler,
  getReposOwnerRepoActionsArtifactsArtifactIdHandler,
  deleteReposOwnerRepoActionsArtifactsArtifactIdHandler,
  getReposOwnerRepoActionsArtifactsArtifactIdZipHandler,
  getReposOwnerRepoActionsJobsHandler,
  getReposOwnerRepoActionsJobsJobIdHandler,
  getReposOwnerRepoActionsJobsJobIdLogsHandler,
  getReposOwnerRepoActionsRunnersHandler,
  postReposOwnerRepoActionsRunnersRegistrationTokenHandler,
  getReposOwnerRepoActionsRunnersRunnerIdHandler,
  deleteReposOwnerRepoActionsRunnersRunnerIdHandler,
  patchReposOwnerRepoActionsRunnersRunnerIdHandler,
  getReposOwnerRepoActionsRunsHandler,
  getReposOwnerRepoActionsRunsRunHandler,
  deleteReposOwnerRepoActionsRunsRunHandler,
  postReposOwnerRepoActionsRunsRunApproveHandler,
  getReposOwnerRepoActionsRunsRunArtifactsHandler,
  getReposOwnerRepoActionsRunsRunAttemptsAttemptHandler,
  getReposOwnerRepoActionsRunsRunAttemptsAttemptJobsHandler,
  postReposOwnerRepoActionsRunsRunCancelHandler,
  postReposOwnerRepoActionsRunsRunForceCancelHandler,
  getReposOwnerRepoActionsRunsRunJobsHandler,
  postReposOwnerRepoActionsRunsRunJobsJobIdRerunHandler,
  getReposOwnerRepoActionsRunsRunLogsHandler,
  postReposOwnerRepoActionsRunsRunRerunHandler,
  postReposOwnerRepoActionsRunsRunRerunFailedJobsHandler,
  getReposOwnerRepoActionsSecretsHandler,
  putReposOwnerRepoActionsSecretsSecretnameHandler,
  deleteReposOwnerRepoActionsSecretsSecretnameHandler,
  getReposOwnerRepoActionsTasksHandler,
  getReposOwnerRepoActionsVariablesHandler,
  getReposOwnerRepoActionsVariablesVariablenameHandler,
  putReposOwnerRepoActionsVariablesVariablenameHandler,
  postReposOwnerRepoActionsVariablesVariablenameHandler,
  deleteReposOwnerRepoActionsVariablesVariablenameHandler,
  getReposOwnerRepoActionsWorkflowsHandler,
  getReposOwnerRepoActionsWorkflowsWorkflowIdHandler,
  putReposOwnerRepoActionsWorkflowsWorkflowIdDisableHandler,
  postReposOwnerRepoActionsWorkflowsWorkflowIdDispatchesHandler,
  putReposOwnerRepoActionsWorkflowsWorkflowIdEnableHandler,
  getReposOwnerRepoActionsWorkflowsWorkflowIdRunsHandler,
  getReposOwnerRepoActivitiesFeedsHandler,
  getReposOwnerRepoArchiveArchiveHandler,
  getReposOwnerRepoAssigneesHandler,
  getReposOwnerRepoAssigneesAssigneeHandler,
  postReposOwnerRepoAvatarHandler,
  deleteReposOwnerRepoAvatarHandler,
  getReposOwnerRepoBranchProtectionsHandler,
  postReposOwnerRepoBranchProtectionsHandler,
  postReposOwnerRepoBranchProtectionsPriorityHandler,
  getReposOwnerRepoBranchProtectionsNameHandler,
  deleteReposOwnerRepoBranchProtectionsNameHandler,
  patchReposOwnerRepoBranchProtectionsNameHandler,
  getReposOwnerRepoBranchesHandler,
  postReposOwnerRepoBranchesHandler,
  getReposOwnerRepoBranchesBranchHandler,
  putReposOwnerRepoBranchesBranchHandler,
  deleteReposOwnerRepoBranchesBranchHandler,
  patchReposOwnerRepoBranchesBranchHandler,
  getReposOwnerRepoCodeSearchHandler,
  getReposOwnerRepoCollaboratorsHandler,
  getReposOwnerRepoCollaboratorsCollaboratorHandler,
  putReposOwnerRepoCollaboratorsCollaboratorHandler,
  deleteReposOwnerRepoCollaboratorsCollaboratorHandler,
  getReposOwnerRepoCollaboratorsCollaboratorPermissionHandler,
  getReposOwnerRepoCommitsHandler,
  getReposOwnerRepoCommitsRefStatusHandler,
  getReposOwnerRepoCommitsRefStatusesHandler,
  getReposOwnerRepoCommitsShaPullHandler,
  getReposOwnerRepoCompareBaseheadHandler,
  getReposOwnerRepoContentsHandler,
  postReposOwnerRepoContentsHandler,
  getReposOwnerRepoContentsExtFilepathHandler,
  getReposOwnerRepoContentsFilepathHandler,
  putReposOwnerRepoContentsFilepathHandler,
  postReposOwnerRepoContentsFilepathHandler,
  deleteReposOwnerRepoContentsFilepathHandler,
  postReposOwnerRepoDiffpatchHandler,
  getReposOwnerRepoEditorconfigFilepathHandler,
  getReposOwnerRepoFileContentsHandler,
  postReposOwnerRepoFileContentsHandler,
  getReposOwnerRepoForksHandler,
  postReposOwnerRepoForksHandler,
  getReposOwnerRepoGitBlobsShaHandler,
  getReposOwnerRepoGitCommitsShaHandler,
  getReposOwnerRepoGitCommitsShaDiffTypeHandler,
  getReposOwnerRepoGitNotesShaHandler,
  getReposOwnerRepoGitRefsHandler,
  getReposOwnerRepoGitRefsRefHandler,
  getReposOwnerRepoGitTagsShaHandler,
  getReposOwnerRepoGitTreesShaHandler,
  getReposOwnerRepoHooksHandler,
  postReposOwnerRepoHooksHandler,
  getReposOwnerRepoHooksGitHandler,
  getReposOwnerRepoHooksGitIdHandler,
  deleteReposOwnerRepoHooksGitIdHandler,
  patchReposOwnerRepoHooksGitIdHandler,
  getReposOwnerRepoHooksIdHandler,
  deleteReposOwnerRepoHooksIdHandler,
  patchReposOwnerRepoHooksIdHandler,
  getReposOwnerRepoHooksIdDeliveriesHandler,
  getReposOwnerRepoHooksIdDeliveriesUuidHandler,
  postReposOwnerRepoHooksIdTestsHandler,
  getReposOwnerRepoIssueConfigHandler,
  getReposOwnerRepoIssueConfigValidateHandler,
  getReposOwnerRepoIssueTemplatesHandler,
  getReposOwnerRepoIssuesHandler,
  postReposOwnerRepoIssuesHandler,
  getReposOwnerRepoIssuesCommentsHandler,
  getReposOwnerRepoIssuesCommentsIdHandler,
  deleteReposOwnerRepoIssuesCommentsIdHandler,
  patchReposOwnerRepoIssuesCommentsIdHandler,
  getReposOwnerRepoIssuesCommentsIdAssetsHandler,
  postReposOwnerRepoIssuesCommentsIdAssetsHandler,
  getReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler,
  deleteReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler,
  patchReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler,
  getReposOwnerRepoIssuesCommentsIdReactionsHandler,
  postReposOwnerRepoIssuesCommentsIdReactionsHandler,
  deleteReposOwnerRepoIssuesCommentsIdReactionsHandler,
  getReposOwnerRepoIssuesPinnedHandler,
  getReposOwnerRepoIssuesIndexHandler,
  deleteReposOwnerRepoIssuesIndexHandler,
  patchReposOwnerRepoIssuesIndexHandler,
  getReposOwnerRepoIssuesIndexAssetsHandler,
  postReposOwnerRepoIssuesIndexAssetsHandler,
  getReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler,
  deleteReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler,
  patchReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler,
  postReposOwnerRepoIssuesIndexAssigneesHandler,
  deleteReposOwnerRepoIssuesIndexAssigneesHandler,
  getReposOwnerRepoIssuesIndexAssigneesAssigneeHandler,
  getReposOwnerRepoIssuesIndexBlocksHandler,
  postReposOwnerRepoIssuesIndexBlocksHandler,
  deleteReposOwnerRepoIssuesIndexBlocksHandler,
  getReposOwnerRepoIssuesIndexCommentsHandler,
  postReposOwnerRepoIssuesIndexCommentsHandler,
  deleteReposOwnerRepoIssuesIndexCommentsIdHandler,
  patchReposOwnerRepoIssuesIndexCommentsIdHandler,
  postReposOwnerRepoIssuesIndexDeadlineHandler,
  getReposOwnerRepoIssuesIndexDependenciesHandler,
  postReposOwnerRepoIssuesIndexDependenciesHandler,
  deleteReposOwnerRepoIssuesIndexDependenciesHandler,
  getReposOwnerRepoIssuesIndexLabelsHandler,
  putReposOwnerRepoIssuesIndexLabelsHandler,
  postReposOwnerRepoIssuesIndexLabelsHandler,
  deleteReposOwnerRepoIssuesIndexLabelsHandler,
  deleteReposOwnerRepoIssuesIndexLabelsIdHandler,
  putReposOwnerRepoIssuesIndexLockHandler,
  deleteReposOwnerRepoIssuesIndexLockHandler,
  postReposOwnerRepoIssuesIndexPinHandler,
  deleteReposOwnerRepoIssuesIndexPinHandler,
  patchReposOwnerRepoIssuesIndexPinPositionHandler,
  getReposOwnerRepoIssuesIndexReactionsHandler,
  postReposOwnerRepoIssuesIndexReactionsHandler,
  deleteReposOwnerRepoIssuesIndexReactionsHandler,
  deleteReposOwnerRepoIssuesIndexStopwatchDeleteHandler,
  postReposOwnerRepoIssuesIndexStopwatchStartHandler,
  postReposOwnerRepoIssuesIndexStopwatchStopHandler,
  getReposOwnerRepoIssuesIndexSubscriptionsHandler,
  getReposOwnerRepoIssuesIndexSubscriptionsCheckHandler,
  putReposOwnerRepoIssuesIndexSubscriptionsUserHandler,
  deleteReposOwnerRepoIssuesIndexSubscriptionsUserHandler,
  getReposOwnerRepoIssuesIndexTimelineHandler,
  getReposOwnerRepoIssuesIndexTimesHandler,
  postReposOwnerRepoIssuesIndexTimesHandler,
  deleteReposOwnerRepoIssuesIndexTimesHandler,
  deleteReposOwnerRepoIssuesIndexTimesIdHandler,
  getReposOwnerRepoKeysHandler,
  postReposOwnerRepoKeysHandler,
  postReposOwnerRepoKeysTokensHandler,
  getReposOwnerRepoKeysIdHandler,
  deleteReposOwnerRepoKeysIdHandler,
  getReposOwnerRepoLabelsHandler,
  postReposOwnerRepoLabelsHandler,
  getReposOwnerRepoLabelsIdHandler,
  deleteReposOwnerRepoLabelsIdHandler,
  patchReposOwnerRepoLabelsIdHandler,
  getReposOwnerRepoLanguagesHandler,
  getReposOwnerRepoLicensesHandler,
  getReposOwnerRepoMediaFilepathHandler,
  getReposOwnerRepoMergeQueueBranchHandler,
  deleteReposOwnerRepoMergeQueueBranchHandler,
  postReposOwnerRepoMergeUpstreamHandler,
  getReposOwnerRepoMilestonesHandler,
  postReposOwnerRepoMilestonesHandler,
  getReposOwnerRepoMilestonesIdHandler,
  deleteReposOwnerRepoMilestonesIdHandler,
  patchReposOwnerRepoMilestonesIdHandler,
  postReposOwnerRepoMirrorSyncHandler,
  getReposOwnerRepoNewPinAllowedHandler,
  getReposOwnerRepoNotificationsHandler,
  putReposOwnerRepoNotificationsHandler,
  getReposOwnerRepoProjectsHandler,
  postReposOwnerRepoProjectsHandler,
  getReposOwnerRepoProjectsIdHandler,
  deleteReposOwnerRepoProjectsIdHandler,
  patchReposOwnerRepoProjectsIdHandler,
  getReposOwnerRepoProjectsIdColumnsHandler,
  postReposOwnerRepoProjectsIdColumnsHandler,
  postReposOwnerRepoProjectsIdColumnsMoveHandler,
  getReposOwnerRepoProjectsIdColumnsColumnIdHandler,
  deleteReposOwnerRepoProjectsIdColumnsColumnIdHandler,
  patchReposOwnerRepoProjectsIdColumnsColumnIdHandler,
  postReposOwnerRepoProjectsIdColumnsColumnIdDefaultHandler,
  getReposOwnerRepoProjectsIdColumnsColumnIdIssuesHandler,
  postReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueIdHandler,
  deleteReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueIdHandler,
  postReposOwnerRepoProjectsIdIssuesIssueIdMoveHandler,
  getReposOwnerRepoProjectsIdWorkflowsHandler,
  postReposOwnerRepoProjectsIdWorkflowsHandler,
  getReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler,
  deleteReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler,
  patchReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler,
  getReposOwnerRepoPullsHandler,
  postReposOwnerRepoPullsHandler,
  postReposOwnerRepoPullsCommentsIdResolveHandler,
  postReposOwnerRepoPullsCommentsIdUnresolveHandler,
  getReposOwnerRepoPullsPinnedHandler,
  getReposOwnerRepoPullsBaseHeadHandler,
  getReposOwnerRepoPullsIndexHandler,
  patchReposOwnerRepoPullsIndexHandler,
  getReposOwnerRepoPullsIndexDiffTypeHandler,
  postReposOwnerRepoPullsIndexCommentsIdRepliesHandler,
  getReposOwnerRepoPullsIndexCommitsHandler,
  getReposOwnerRepoPullsIndexFilesHandler,
  getReposOwnerRepoPullsIndexMergeHandler,
  postReposOwnerRepoPullsIndexMergeHandler,
  deleteReposOwnerRepoPullsIndexMergeHandler,
  getReposOwnerRepoPullsIndexMergeQueueHandler,
  postReposOwnerRepoPullsIndexMergeQueueHandler,
  deleteReposOwnerRepoPullsIndexMergeQueueHandler,
  postReposOwnerRepoPullsIndexRequestedReviewersHandler,
  deleteReposOwnerRepoPullsIndexRequestedReviewersHandler,
  getReposOwnerRepoPullsIndexReviewsHandler,
  postReposOwnerRepoPullsIndexReviewsHandler,
  getReposOwnerRepoPullsIndexReviewsIdHandler,
  putReposOwnerRepoPullsIndexReviewsIdHandler,
  postReposOwnerRepoPullsIndexReviewsIdHandler,
  deleteReposOwnerRepoPullsIndexReviewsIdHandler,
  getReposOwnerRepoPullsIndexReviewsIdCommentsHandler,
  postReposOwnerRepoPullsIndexReviewsIdDismissalsHandler,
  postReposOwnerRepoPullsIndexReviewsIdUndismissalsHandler,
  postReposOwnerRepoPullsIndexUpdateHandler,
  getReposOwnerRepoPushMirrorsHandler,
  postReposOwnerRepoPushMirrorsHandler,
  postReposOwnerRepoPushMirrorsSyncHandler,
  getReposOwnerRepoPushMirrorsNameHandler,
  deleteReposOwnerRepoPushMirrorsNameHandler,
  getReposOwnerRepoRawFilepathHandler,
  getReposOwnerRepoReleasesHandler,
  postReposOwnerRepoReleasesHandler,
  getReposOwnerRepoReleasesLatestHandler,
  getReposOwnerRepoReleasesTagsTagHandler,
  deleteReposOwnerRepoReleasesTagsTagHandler,
  getReposOwnerRepoReleasesIdHandler,
  deleteReposOwnerRepoReleasesIdHandler,
  patchReposOwnerRepoReleasesIdHandler,
  getReposOwnerRepoReleasesIdAssetsHandler,
  postReposOwnerRepoReleasesIdAssetsHandler,
  getReposOwnerRepoReleasesIdAssetsAttachmentIdHandler,
  deleteReposOwnerRepoReleasesIdAssetsAttachmentIdHandler,
  patchReposOwnerRepoReleasesIdAssetsAttachmentIdHandler,
  getReposOwnerRepoReviewersHandler,
  getReposOwnerRepoSigningKeyGpgHandler,
  getReposOwnerRepoSigningKeyPubHandler,
  getReposOwnerRepoStargazersHandler,
  getReposOwnerRepoStatusesShaHandler,
  postReposOwnerRepoStatusesShaHandler,
  getReposOwnerRepoSubscribersHandler,
  getReposOwnerRepoSubscriptionHandler,
  putReposOwnerRepoSubscriptionHandler,
  deleteReposOwnerRepoSubscriptionHandler,
  getReposOwnerRepoTagProtectionsHandler,
  postReposOwnerRepoTagProtectionsHandler,
  getReposOwnerRepoTagProtectionsIdHandler,
  deleteReposOwnerRepoTagProtectionsIdHandler,
  patchReposOwnerRepoTagProtectionsIdHandler,
  getReposOwnerRepoTagsHandler,
  postReposOwnerRepoTagsHandler,
  getReposOwnerRepoTagsTagHandler,
  deleteReposOwnerRepoTagsTagHandler,
  getReposOwnerRepoTeamsHandler,
  getReposOwnerRepoTeamsTeamHandler,
  putReposOwnerRepoTeamsTeamHandler,
  deleteReposOwnerRepoTeamsTeamHandler,
  getReposOwnerRepoTimesHandler,
  getReposOwnerRepoTimesUserHandler,
  getReposOwnerRepoTopicsHandler,
  putReposOwnerRepoTopicsHandler,
  putReposOwnerRepoTopicsTopicHandler,
  deleteReposOwnerRepoTopicsTopicHandler,
  postReposOwnerRepoTransferHandler,
  postReposOwnerRepoTransferAcceptHandler,
  postReposOwnerRepoTransferRejectHandler,
  postReposOwnerRepoWikiNewHandler,
  getReposOwnerRepoWikiPagePageNameHandler,
  deleteReposOwnerRepoWikiPagePageNameHandler,
  patchReposOwnerRepoWikiPagePageNameHandler,
  getReposOwnerRepoWikiPagesHandler,
  getReposOwnerRepoWikiRevisionsPageNameHandler,
  postReposTemplateOwnerTemplateRepoGenerateHandler,
} from '../routes'

export const reposHandler = new Hono()
  .get(
    '/repos/issues/search',
    getReposIssuesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/migrate',
    postReposMigrateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/search',
    getReposSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo',
    getReposOwnerRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo',
    deleteReposOwnerRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo',
    patchReposOwnerRepoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts',
    getReposOwnerRepoActionsArtifactsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id',
    getReposOwnerRepoActionsArtifactsArtifactIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id',
    deleteReposOwnerRepoActionsArtifactsArtifactIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id/zip',
    getReposOwnerRepoActionsArtifactsArtifactIdZipHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/jobs',
    getReposOwnerRepoActionsJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/jobs/:job_id',
    getReposOwnerRepoActionsJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/jobs/:job_id/logs',
    getReposOwnerRepoActionsJobsJobIdLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/runners',
    getReposOwnerRepoActionsRunnersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/actions/runners/registration-token',
    postReposOwnerRepoActionsRunnersRegistrationTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    getReposOwnerRepoActionsRunnersRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    deleteReposOwnerRepoActionsRunnersRunnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    patchReposOwnerRepoActionsRunnersRunnerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/runs',
    getReposOwnerRepoActionsRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run',
    getReposOwnerRepoActionsRunsRunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/actions/runs/:run',
    deleteReposOwnerRepoActionsRunsRunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/approve',
    postReposOwnerRepoActionsRunsRunApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/artifacts',
    getReposOwnerRepoActionsRunsRunArtifactsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt',
    getReposOwnerRepoActionsRunsRunAttemptsAttemptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt/jobs',
    getReposOwnerRepoActionsRunsRunAttemptsAttemptJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/cancel',
    postReposOwnerRepoActionsRunsRunCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/force-cancel',
    postReposOwnerRepoActionsRunsRunForceCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/jobs',
    getReposOwnerRepoActionsRunsRunJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/jobs/:job_id/rerun',
    postReposOwnerRepoActionsRunsRunJobsJobIdRerunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/logs',
    getReposOwnerRepoActionsRunsRunLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/rerun',
    postReposOwnerRepoActionsRunsRunRerunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/rerun-failed-jobs',
    postReposOwnerRepoActionsRunsRunRerunFailedJobsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/secrets',
    getReposOwnerRepoActionsSecretsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/actions/secrets/:secretname',
    putReposOwnerRepoActionsSecretsSecretnameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/actions/secrets/:secretname',
    deleteReposOwnerRepoActionsSecretsSecretnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/tasks',
    getReposOwnerRepoActionsTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/variables',
    getReposOwnerRepoActionsVariablesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/variables/:variablename',
    getReposOwnerRepoActionsVariablesVariablenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/actions/variables/:variablename',
    putReposOwnerRepoActionsVariablesVariablenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/actions/variables/:variablename',
    postReposOwnerRepoActionsVariablesVariablenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/actions/variables/:variablename',
    deleteReposOwnerRepoActionsVariablesVariablenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/workflows',
    getReposOwnerRepoActionsWorkflowsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/workflows/:workflow_id',
    getReposOwnerRepoActionsWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/disable',
    putReposOwnerRepoActionsWorkflowsWorkflowIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/dispatches',
    postReposOwnerRepoActionsWorkflowsWorkflowIdDispatchesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/enable',
    putReposOwnerRepoActionsWorkflowsWorkflowIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/runs',
    getReposOwnerRepoActionsWorkflowsWorkflowIdRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/activities/feeds',
    getReposOwnerRepoActivitiesFeedsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/archive/:archive',
    getReposOwnerRepoArchiveArchiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/assignees',
    getReposOwnerRepoAssigneesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/assignees/:assignee',
    getReposOwnerRepoAssigneesAssigneeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/avatar',
    postReposOwnerRepoAvatarHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/avatar',
    deleteReposOwnerRepoAvatarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/branch_protections',
    getReposOwnerRepoBranchProtectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/branch_protections',
    postReposOwnerRepoBranchProtectionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/branch_protections/priority',
    postReposOwnerRepoBranchProtectionsPriorityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/branch_protections/:name',
    getReposOwnerRepoBranchProtectionsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/branch_protections/:name',
    deleteReposOwnerRepoBranchProtectionsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/branch_protections/:name',
    patchReposOwnerRepoBranchProtectionsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/branches',
    getReposOwnerRepoBranchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/branches',
    postReposOwnerRepoBranchesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/branches/:branch',
    getReposOwnerRepoBranchesBranchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/branches/:branch',
    putReposOwnerRepoBranchesBranchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/branches/:branch',
    deleteReposOwnerRepoBranchesBranchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/branches/:branch',
    patchReposOwnerRepoBranchesBranchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/code/search',
    getReposOwnerRepoCodeSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/collaborators',
    getReposOwnerRepoCollaboratorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/collaborators/:collaborator',
    getReposOwnerRepoCollaboratorsCollaboratorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/collaborators/:collaborator',
    putReposOwnerRepoCollaboratorsCollaboratorHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/collaborators/:collaborator',
    deleteReposOwnerRepoCollaboratorsCollaboratorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/collaborators/:collaborator/permission',
    getReposOwnerRepoCollaboratorsCollaboratorPermissionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/commits',
    getReposOwnerRepoCommitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/commits/:ref/status',
    getReposOwnerRepoCommitsRefStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/commits/:ref/statuses',
    getReposOwnerRepoCommitsRefStatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/commits/:sha/pull',
    getReposOwnerRepoCommitsShaPullHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/compare/:basehead',
    getReposOwnerRepoCompareBaseheadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/contents',
    getReposOwnerRepoContentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/contents',
    postReposOwnerRepoContentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/contents-ext/:filepath',
    getReposOwnerRepoContentsExtFilepathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/contents/:filepath',
    getReposOwnerRepoContentsFilepathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/contents/:filepath',
    putReposOwnerRepoContentsFilepathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/contents/:filepath',
    postReposOwnerRepoContentsFilepathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/contents/:filepath',
    deleteReposOwnerRepoContentsFilepathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/diffpatch',
    postReposOwnerRepoDiffpatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/editorconfig/:filepath',
    getReposOwnerRepoEditorconfigFilepathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/file-contents',
    getReposOwnerRepoFileContentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/file-contents',
    postReposOwnerRepoFileContentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/forks',
    getReposOwnerRepoForksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/forks',
    postReposOwnerRepoForksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/git/blobs/:sha',
    getReposOwnerRepoGitBlobsShaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/git/commits/:sha',
    getReposOwnerRepoGitCommitsShaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/git/commits/:sha.:diffType',
    getReposOwnerRepoGitCommitsShaDiffTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/git/notes/:sha',
    getReposOwnerRepoGitNotesShaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/git/refs',
    getReposOwnerRepoGitRefsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/git/refs/:ref',
    getReposOwnerRepoGitRefsRefHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/git/tags/:sha',
    getReposOwnerRepoGitTagsShaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/git/trees/:sha',
    getReposOwnerRepoGitTreesShaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/hooks',
    getReposOwnerRepoHooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/hooks',
    postReposOwnerRepoHooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/hooks/git',
    getReposOwnerRepoHooksGitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/hooks/git/:id',
    getReposOwnerRepoHooksGitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/hooks/git/:id',
    deleteReposOwnerRepoHooksGitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/hooks/git/:id',
    patchReposOwnerRepoHooksGitIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/hooks/:id',
    getReposOwnerRepoHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/hooks/:id',
    deleteReposOwnerRepoHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/hooks/:id',
    patchReposOwnerRepoHooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/hooks/:id/deliveries',
    getReposOwnerRepoHooksIdDeliveriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/hooks/:id/deliveries/:uuid',
    getReposOwnerRepoHooksIdDeliveriesUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/hooks/:id/tests',
    postReposOwnerRepoHooksIdTestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issue_config',
    getReposOwnerRepoIssueConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issue_config/validate',
    getReposOwnerRepoIssueConfigValidateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issue_templates',
    getReposOwnerRepoIssueTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues',
    getReposOwnerRepoIssuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues',
    postReposOwnerRepoIssuesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/comments',
    getReposOwnerRepoIssuesCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id',
    getReposOwnerRepoIssuesCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id',
    deleteReposOwnerRepoIssuesCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/issues/comments/:id',
    patchReposOwnerRepoIssuesCommentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/assets',
    getReposOwnerRepoIssuesCommentsIdAssetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/comments/:id/assets',
    postReposOwnerRepoIssuesCommentsIdAssetsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    getReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    deleteReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    patchReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    getReposOwnerRepoIssuesCommentsIdReactionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    postReposOwnerRepoIssuesCommentsIdReactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    deleteReposOwnerRepoIssuesCommentsIdReactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/pinned',
    getReposOwnerRepoIssuesPinnedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index',
    getReposOwnerRepoIssuesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index',
    deleteReposOwnerRepoIssuesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/issues/:index',
    patchReposOwnerRepoIssuesIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assets',
    getReposOwnerRepoIssuesIndexAssetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/assets',
    postReposOwnerRepoIssuesIndexAssetsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    getReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    deleteReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    patchReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/assignees',
    postReposOwnerRepoIssuesIndexAssigneesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/assignees',
    deleteReposOwnerRepoIssuesIndexAssigneesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assignees/:assignee',
    getReposOwnerRepoIssuesIndexAssigneesAssigneeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/blocks',
    getReposOwnerRepoIssuesIndexBlocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/blocks',
    postReposOwnerRepoIssuesIndexBlocksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/blocks',
    deleteReposOwnerRepoIssuesIndexBlocksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/comments',
    getReposOwnerRepoIssuesIndexCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/comments',
    postReposOwnerRepoIssuesIndexCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/comments/:id',
    deleteReposOwnerRepoIssuesIndexCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/comments/:id',
    patchReposOwnerRepoIssuesIndexCommentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/deadline',
    postReposOwnerRepoIssuesIndexDeadlineHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/dependencies',
    getReposOwnerRepoIssuesIndexDependenciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/dependencies',
    postReposOwnerRepoIssuesIndexDependenciesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/dependencies',
    deleteReposOwnerRepoIssuesIndexDependenciesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/labels',
    getReposOwnerRepoIssuesIndexLabelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/issues/:index/labels',
    putReposOwnerRepoIssuesIndexLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/labels',
    postReposOwnerRepoIssuesIndexLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/labels',
    deleteReposOwnerRepoIssuesIndexLabelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/labels/:id',
    deleteReposOwnerRepoIssuesIndexLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/issues/:index/lock',
    putReposOwnerRepoIssuesIndexLockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/lock',
    deleteReposOwnerRepoIssuesIndexLockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/pin',
    postReposOwnerRepoIssuesIndexPinHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/pin',
    deleteReposOwnerRepoIssuesIndexPinHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/pin/:position',
    patchReposOwnerRepoIssuesIndexPinPositionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/reactions',
    getReposOwnerRepoIssuesIndexReactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/reactions',
    postReposOwnerRepoIssuesIndexReactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/reactions',
    deleteReposOwnerRepoIssuesIndexReactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/stopwatch/delete',
    deleteReposOwnerRepoIssuesIndexStopwatchDeleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/stopwatch/start',
    postReposOwnerRepoIssuesIndexStopwatchStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/stopwatch/stop',
    postReposOwnerRepoIssuesIndexStopwatchStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/subscriptions',
    getReposOwnerRepoIssuesIndexSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/subscriptions/check',
    getReposOwnerRepoIssuesIndexSubscriptionsCheckHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/issues/:index/subscriptions/:user',
    putReposOwnerRepoIssuesIndexSubscriptionsUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/subscriptions/:user',
    deleteReposOwnerRepoIssuesIndexSubscriptionsUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/timeline',
    getReposOwnerRepoIssuesIndexTimelineHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/issues/:index/times',
    getReposOwnerRepoIssuesIndexTimesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/issues/:index/times',
    postReposOwnerRepoIssuesIndexTimesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/times',
    deleteReposOwnerRepoIssuesIndexTimesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/times/:id',
    deleteReposOwnerRepoIssuesIndexTimesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/keys',
    getReposOwnerRepoKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/keys',
    postReposOwnerRepoKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/keys/tokens',
    postReposOwnerRepoKeysTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/keys/:id',
    getReposOwnerRepoKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/keys/:id',
    deleteReposOwnerRepoKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/labels',
    getReposOwnerRepoLabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/labels',
    postReposOwnerRepoLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/labels/:id',
    getReposOwnerRepoLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/labels/:id',
    deleteReposOwnerRepoLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/labels/:id',
    patchReposOwnerRepoLabelsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/languages',
    getReposOwnerRepoLanguagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/licenses',
    getReposOwnerRepoLicensesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/media/:filepath',
    getReposOwnerRepoMediaFilepathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/merge-queue/:branch',
    getReposOwnerRepoMergeQueueBranchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/merge-queue/:branch',
    deleteReposOwnerRepoMergeQueueBranchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/merge-upstream',
    postReposOwnerRepoMergeUpstreamHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/milestones',
    getReposOwnerRepoMilestonesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/milestones',
    postReposOwnerRepoMilestonesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/milestones/:id',
    getReposOwnerRepoMilestonesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/milestones/:id',
    deleteReposOwnerRepoMilestonesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/milestones/:id',
    patchReposOwnerRepoMilestonesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/mirror-sync',
    postReposOwnerRepoMirrorSyncHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/new_pin_allowed',
    getReposOwnerRepoNewPinAllowedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/notifications',
    getReposOwnerRepoNotificationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/notifications',
    putReposOwnerRepoNotificationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/projects',
    getReposOwnerRepoProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/projects',
    postReposOwnerRepoProjectsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/projects/:id',
    getReposOwnerRepoProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/projects/:id',
    deleteReposOwnerRepoProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/projects/:id',
    patchReposOwnerRepoProjectsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns',
    getReposOwnerRepoProjectsIdColumnsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns',
    postReposOwnerRepoProjectsIdColumnsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/move',
    postReposOwnerRepoProjectsIdColumnsMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    getReposOwnerRepoProjectsIdColumnsColumnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    deleteReposOwnerRepoProjectsIdColumnsColumnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    patchReposOwnerRepoProjectsIdColumnsColumnIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/default',
    postReposOwnerRepoProjectsIdColumnsColumnIdDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues',
    getReposOwnerRepoProjectsIdColumnsColumnIdIssuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues/:issue_id',
    postReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues/:issue_id',
    deleteReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/projects/:id/issues/:issue_id/move',
    postReposOwnerRepoProjectsIdIssuesIssueIdMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/projects/:id/workflows',
    getReposOwnerRepoProjectsIdWorkflowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/projects/:id/workflows',
    postReposOwnerRepoProjectsIdWorkflowsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    getReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    deleteReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    patchReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls',
    getReposOwnerRepoPullsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls',
    postReposOwnerRepoPullsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls/comments/:id/resolve',
    postReposOwnerRepoPullsCommentsIdResolveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls/comments/:id/unresolve',
    postReposOwnerRepoPullsCommentsIdUnresolveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls/pinned',
    getReposOwnerRepoPullsPinnedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls/:base/:head',
    getReposOwnerRepoPullsBaseHeadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls/:index',
    getReposOwnerRepoPullsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/pulls/:index',
    patchReposOwnerRepoPullsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls/:index.:diffType',
    getReposOwnerRepoPullsIndexDiffTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/comments/:id/replies',
    postReposOwnerRepoPullsIndexCommentsIdRepliesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/commits',
    getReposOwnerRepoPullsIndexCommitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/files',
    getReposOwnerRepoPullsIndexFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/merge',
    getReposOwnerRepoPullsIndexMergeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/merge',
    postReposOwnerRepoPullsIndexMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/merge',
    deleteReposOwnerRepoPullsIndexMergeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    getReposOwnerRepoPullsIndexMergeQueueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    postReposOwnerRepoPullsIndexMergeQueueHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    deleteReposOwnerRepoPullsIndexMergeQueueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/requested_reviewers',
    postReposOwnerRepoPullsIndexRequestedReviewersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/requested_reviewers',
    deleteReposOwnerRepoPullsIndexRequestedReviewersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews',
    getReposOwnerRepoPullsIndexReviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews',
    postReposOwnerRepoPullsIndexReviewsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    getReposOwnerRepoPullsIndexReviewsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    putReposOwnerRepoPullsIndexReviewsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    postReposOwnerRepoPullsIndexReviewsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    deleteReposOwnerRepoPullsIndexReviewsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/comments',
    getReposOwnerRepoPullsIndexReviewsIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/dismissals',
    postReposOwnerRepoPullsIndexReviewsIdDismissalsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/undismissals',
    postReposOwnerRepoPullsIndexReviewsIdUndismissalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/update',
    postReposOwnerRepoPullsIndexUpdateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/push_mirrors',
    getReposOwnerRepoPushMirrorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/push_mirrors',
    postReposOwnerRepoPushMirrorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/push_mirrors-sync',
    postReposOwnerRepoPushMirrorsSyncHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/push_mirrors/:name',
    getReposOwnerRepoPushMirrorsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/push_mirrors/:name',
    deleteReposOwnerRepoPushMirrorsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/raw/:filepath',
    getReposOwnerRepoRawFilepathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/releases',
    getReposOwnerRepoReleasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/releases',
    postReposOwnerRepoReleasesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/releases/latest',
    getReposOwnerRepoReleasesLatestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/releases/tags/:tag',
    getReposOwnerRepoReleasesTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/releases/tags/:tag',
    deleteReposOwnerRepoReleasesTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/releases/:id',
    getReposOwnerRepoReleasesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/releases/:id',
    deleteReposOwnerRepoReleasesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/releases/:id',
    patchReposOwnerRepoReleasesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/releases/:id/assets',
    getReposOwnerRepoReleasesIdAssetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/releases/:id/assets',
    postReposOwnerRepoReleasesIdAssetsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    getReposOwnerRepoReleasesIdAssetsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    deleteReposOwnerRepoReleasesIdAssetsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    patchReposOwnerRepoReleasesIdAssetsAttachmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/reviewers',
    getReposOwnerRepoReviewersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/signing-key.gpg',
    getReposOwnerRepoSigningKeyGpgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/signing-key.pub',
    getReposOwnerRepoSigningKeyPubHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/stargazers',
    getReposOwnerRepoStargazersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/statuses/:sha',
    getReposOwnerRepoStatusesShaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/statuses/:sha',
    postReposOwnerRepoStatusesShaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/subscribers',
    getReposOwnerRepoSubscribersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/subscription',
    getReposOwnerRepoSubscriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/subscription',
    putReposOwnerRepoSubscriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/subscription',
    deleteReposOwnerRepoSubscriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/tag_protections',
    getReposOwnerRepoTagProtectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/tag_protections',
    postReposOwnerRepoTagProtectionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/tag_protections/:id',
    getReposOwnerRepoTagProtectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/tag_protections/:id',
    deleteReposOwnerRepoTagProtectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/tag_protections/:id',
    patchReposOwnerRepoTagProtectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/tags',
    getReposOwnerRepoTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/tags',
    postReposOwnerRepoTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/tags/:tag',
    getReposOwnerRepoTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/tags/:tag',
    deleteReposOwnerRepoTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/teams',
    getReposOwnerRepoTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/teams/:team',
    getReposOwnerRepoTeamsTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/teams/:team',
    putReposOwnerRepoTeamsTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/teams/:team',
    deleteReposOwnerRepoTeamsTeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/times',
    getReposOwnerRepoTimesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/times/:user',
    getReposOwnerRepoTimesUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/topics',
    getReposOwnerRepoTopicsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/topics',
    putReposOwnerRepoTopicsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repos/:owner/:repo/topics/:topic',
    putReposOwnerRepoTopicsTopicHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/topics/:topic',
    deleteReposOwnerRepoTopicsTopicHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/transfer',
    postReposOwnerRepoTransferHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/transfer/accept',
    postReposOwnerRepoTransferAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/transfer/reject',
    postReposOwnerRepoTransferRejectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:owner/:repo/wiki/new',
    postReposOwnerRepoWikiNewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/wiki/page/:pageName',
    getReposOwnerRepoWikiPagePageNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repos/:owner/:repo/wiki/page/:pageName',
    deleteReposOwnerRepoWikiPagePageNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repos/:owner/:repo/wiki/page/:pageName',
    patchReposOwnerRepoWikiPagePageNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/wiki/pages',
    getReposOwnerRepoWikiPagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repos/:owner/:repo/wiki/revisions/:pageName',
    getReposOwnerRepoWikiRevisionsPageNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repos/:template_owner/:template_repo/generate',
    postReposTemplateOwnerTemplateRepoGenerateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
