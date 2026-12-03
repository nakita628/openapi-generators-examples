import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountSchema,
  ApplicationPropertySchema,
  BranchSchema,
  BranchingModelSchema,
  BranchingModelSettingsSchema,
  BranchrestrictionSchema,
  CommentResolutionSchema,
  CommentSchema,
  CommitCommentSchema,
  CommitSchema,
  CommitstatusSchema,
  DeployKeySchema,
  DeploymentEnvironmentSchema,
  DeploymentSchema,
  DeploymentVariableSchema,
  EffectiveRepoBranchingModelSchema,
  MergeQueuePullrequestSchema,
  MergeQueueSchema,
  PaginatedAccountsSchema,
  PaginatedAnnotationsSchema,
  PaginatedBranchesSchema,
  PaginatedBranchrestrictionsSchema,
  PaginatedChangesetSchema,
  PaginatedCommitCommentsSchema,
  PaginatedCommitstatusesSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedDeployKeysSchema,
  PaginatedDeploymentVariableSchema,
  PaginatedDeploymentsSchema,
  PaginatedDiffstatsSchema,
  PaginatedEnvironmentsSchema,
  PaginatedFileConflictsSchema,
  PaginatedFilesSchema,
  PaginatedMergeQueuePullrequestsSchema,
  PaginatedMergeQueuesSchema,
  PaginatedPipelineCachesSchema,
  PaginatedPipelineKnownHostsSchema,
  PaginatedPipelineRunnersSchema,
  PaginatedPipelineScheduleExecutionsSchema,
  PaginatedPipelineSchedulesSchema,
  PaginatedPipelineStepsSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedPipelinesSchema,
  PaginatedPullrequestCommentsSchema,
  PaginatedPullrequestsSchema,
  PaginatedRefsSchema,
  PaginatedReportsSchema,
  PaginatedRepositoriesSchema,
  PaginatedRepositoryGroupPermissionsSchema,
  PaginatedRepositoryUserPermissionsSchema,
  PaginatedTagsSchema,
  PaginatedTasksSchema,
  PaginatedTreeentriesSchema,
  PaginatedWebhookSubscriptionsSchema,
  ParticipantSchema,
  PipelineBuildNumberSchema,
  PipelineCacheContentUriSchema,
  PipelineKnownHostSchema,
  PipelineRunnerSchema,
  PipelineSchedulePostRequestBodySchema,
  PipelineSchedulePutRequestBodySchema,
  PipelineScheduleSchema,
  PipelineSchema,
  PipelineSshKeyPairSchema,
  PipelineStepSchema,
  PipelineVariableSchema,
  PipelinesConfigSchema,
  PullrequestCommentSchema,
  PullrequestCommentTaskSchema,
  PullrequestMergeabilityChecksSchema,
  PullrequestSchema,
  ReportAnnotationSchema,
  ReportSchema,
  RepositoryGroupPermissionSchema,
  RepositoryInheritanceStateSchema,
  RepositorySchema,
  RepositoryUserPermissionSchema,
  TagSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  getRepositoriesWorkspace: t.procedure
    .input(
      type({
        workspace: 'string',
        'role?': "'admin' | 'contributor' | 'member' | 'owner'",
        'q?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PaginatedRepositoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlug: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlug: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', body: RepositorySchema }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlug: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', body: RepositorySchema }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlug: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', 'redirect_to?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchRestrictions: t.procedure
    .input(
      type({ repo_slug: 'string', workspace: 'string', 'kind?': 'string', 'pattern?': 'string' }),
    )
    .output(PaginatedBranchrestrictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugBranchRestrictions: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', body: BranchrestrictionSchema }))
    .output(BranchrestrictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(type({ id: 'string', repo_slug: 'string', workspace: 'string' }))
    .output(BranchrestrictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(
      type({
        id: 'string',
        repo_slug: 'string',
        workspace: 'string',
        body: BranchrestrictionSchema,
      }),
    )
    .output(BranchrestrictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(type({ id: 'string', repo_slug: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchingModel: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(BranchingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchingModelSettings: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(BranchingModelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugBranchingModelSettings: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(BranchingModelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommit: t.procedure
    .input(type({ commit: 'string', repo_slug: 'string', workspace: 'string' }))
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitApprove: t.procedure
    .input(type({ commit: 'string', repo_slug: 'string', workspace: 'string' }))
    .output(ParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitApprove: t.procedure
    .input(type({ commit: 'string', repo_slug: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitComments: t.procedure
    .input(
      type({
        commit: 'string',
        repo_slug: 'string',
        workspace: 'string',
        'q?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PaginatedCommitCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitComments: t.procedure
    .input(
      type({
        commit: 'string',
        repo_slug: 'string',
        workspace: 'string',
        body: CommitCommentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        commit: 'string',
        repo_slug: 'string',
        workspace: 'string',
      }),
    )
    .output(CommitCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        commit: 'string',
        repo_slug: 'string',
        workspace: 'string',
        body: CommitCommentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        commit: 'string',
        repo_slug: 'string',
        workspace: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    )
    .output(ApplicationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        app_key: 'string',
        property_name: 'string',
        '_attributes?': type("'public' | 'read_only'").array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitPullrequests: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pagelen?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReports: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', commit: 'string' }))
    .output(PaginatedReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', commit: 'string', reportId: 'string' }))
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
        body: ReportSchema,
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', commit: 'string', reportId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotations: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', commit: 'string', reportId: 'string' }))
    .output(PaginatedAnnotationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotations: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
        body: type(type(ReportAnnotationSchema).array()).and(type('1 <= unknown[] <= 100')),
      }),
    )
    .output(type(ReportAnnotationSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
        annotationId: 'string',
      }),
    )
    .output(ReportAnnotationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
        annotationId: 'string',
        body: ReportAnnotationSchema,
      }),
    )
    .output(ReportAnnotationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        commit: 'string',
        reportId: 'string',
        annotationId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitStatuses: t.procedure
    .input(
      type({
        commit: 'string',
        repo_slug: 'string',
        workspace: 'string',
        'refname?': 'string',
        'q?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PaginatedCommitstatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuild: t.procedure
    .input(
      type({
        commit: 'string',
        repo_slug: 'string',
        workspace: 'string',
        body: CommitstatusSchema,
      }),
    )
    .output(CommitstatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKey: t.procedure
    .input(type({ commit: 'string', key: 'string', repo_slug: 'string', workspace: 'string' }))
    .output(CommitstatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKey: t.procedure
    .input(
      type({
        commit: 'string',
        key: 'string',
        repo_slug: 'string',
        workspace: 'string',
        body: CommitstatusSchema,
      }),
    )
    .output(CommitstatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommits: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(PaginatedChangesetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommits: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(PaginatedChangesetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitsRevision: t.procedure
    .input(type({ repo_slug: 'string', revision: 'string', workspace: 'string' }))
    .output(PaginatedChangesetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitsRevision: t.procedure
    .input(type({ repo_slug: 'string', revision: 'string', workspace: 'string' }))
    .output(PaginatedChangesetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDefaultReviewers: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(PaginatedAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(type({ repo_slug: 'string', target_username: 'string', workspace: 'string' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(type({ repo_slug: 'string', target_username: 'string', workspace: 'string' }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(type({ repo_slug: 'string', target_username: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployKeys: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(PaginatedDeployKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDeployKeys: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(type({ key_id: 'string', repo_slug: 'string', workspace: 'string' }))
    .output(DeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(type({ key_id: 'string', repo_slug: 'string', workspace: 'string' }))
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(type({ key_id: 'string', repo_slug: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployments: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(PaginatedDeploymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', deployment_uuid: 'string' }))
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariables: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' }))
    .output(PaginatedDeploymentVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariables:
    t.procedure
      .input(
        type({
          workspace: 'string',
          repo_slug: 'string',
          environment_uuid: 'string',
          body: DeploymentVariableSchema,
        }),
      )
      .output(DeploymentVariableSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuid:
    t.procedure
      .input(
        type({
          workspace: 'string',
          repo_slug: 'string',
          environment_uuid: 'string',
          variable_uuid: 'string',
          body: DeploymentVariableSchema,
        }),
      )
      .output(DeploymentVariableSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuid:
    t.procedure
      .input(
        type({
          workspace: 'string',
          repo_slug: 'string',
          environment_uuid: 'string',
          variable_uuid: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugDiffSpec: t.procedure
    .input(
      type({
        repo_slug: 'string',
        spec: 'string',
        workspace: 'string',
        'context?': 'number.integer',
        'path?': 'string',
        'ignore_whitespace?': 'boolean',
        'binary?': 'boolean',
        'renames?': 'boolean',
        'merge?': 'boolean',
        'topic?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDiffstatSpec: t.procedure
    .input(
      type({
        'ignore_whitespace?': 'boolean',
        'merge?': 'boolean',
        'path?': 'string',
        'renames?': 'boolean',
        repo_slug: 'string',
        spec: 'string',
        'topic?': 'boolean',
        workspace: 'string',
      }),
    )
    .output(PaginatedDiffstatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDownloads: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDownloads: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDownloadsFilename: t.procedure
    .input(type({ filename: 'string', repo_slug: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDownloadsFilename: t.procedure
    .input(type({ filename: 'string', repo_slug: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEffectiveBranchingModel: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(EffectiveRepoBranchingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewers: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(PaginatedDefaultReviewerAndTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEnvironments: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(PaginatedEnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugEnvironments: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', body: DeploymentEnvironmentSchema }))
    .output(DeploymentEnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' }))
    .output(DeploymentEnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChanges: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', environment_uuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugFileConflictsSpec: t.procedure
    .input(type({ repo_slug: 'string', spec: 'string', workspace: 'string' }))
    .output(PaginatedFileConflictsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugFilehistoryCommitPath: t.procedure
    .input(
      type({
        commit: 'string',
        path: 'string',
        repo_slug: 'string',
        workspace: 'string',
        'renames?': 'string',
        'q?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PaginatedFilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugForks: t.procedure
    .input(
      type({
        repo_slug: 'string',
        workspace: 'string',
        'role?': "'admin' | 'contributor' | 'member' | 'owner'",
        'q?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PaginatedRepositoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugForks: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', body: RepositorySchema }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugHooks: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(PaginatedWebhookSubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugHooks: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', uid: 'string' }))
    .output(WebhookSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', uid: 'string' }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', uid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeBaseRevspec: t.procedure
    .input(type({ repo_slug: 'string', revspec: 'string', workspace: 'string' }))
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeQueues: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        'target_branch?': 'string',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'pagelen?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(PaginatedMergeQueuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', merge_queue_uuid: 'string.uuid' }))
    .output(MergeQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueue: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        merge_queue_uuid: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'pagelen?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(PaginatedMergeQueuePullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestId: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        merge_queue_uuid: 'string.uuid',
        pullrequest_id: 'number.integer',
      }),
    )
    .output(MergeQueuePullrequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugMergeQueuesMergeQueueUuidQueuePullrequestId: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        merge_queue_uuid: 'string.uuid',
        pullrequest_id: 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugOverrideSettings: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(RepositoryInheritanceStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugOverrideSettings: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPatchSpec: t.procedure
    .input(type({ repo_slug: 'string', spec: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigGroups: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(PaginatedRepositoryGroupPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(type({ group_slug: 'string', repo_slug: 'string', workspace: 'string' }))
    .output(RepositoryGroupPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(
      type({
        group_slug: 'string',
        repo_slug: 'string',
        workspace: 'string',
        permission: "'read' | 'write' | 'admin'",
      }),
    )
    .output(RepositoryGroupPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(type({ group_slug: 'string', repo_slug: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigUsers: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(PaginatedRepositoryUserPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(type({ repo_slug: 'string', selected_user_id: 'string', workspace: 'string' }))
    .output(RepositoryUserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      type({
        repo_slug: 'string',
        selected_user_id: 'string',
        workspace: 'string',
        permission: "'read' | 'write' | 'admin'",
      }),
    )
    .output(RepositoryUserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(type({ repo_slug: 'string', selected_user_id: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelines: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        'creator.uuid?': 'string.uuid',
        'target.ref_type?': "'BRANCH' | 'TAG' | 'ANNOTATED_TAG'",
        'target.ref_name?': 'string',
        'target.branch?': 'string',
        'target.commit.hash?': 'string',
        'target.selector.pattern?': 'string',
        'target.selector.type?': "'BRANCH' | 'TAG' | 'CUSTOM' | 'PULLREQUESTS' | 'DEFAULT'",
        'created_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'trigger_type?': "'PUSH' | 'MANUAL' | 'SCHEDULED' | 'PARENT_STEP'",
        'status?':
          "'PARSING' | 'PENDING' | 'PAUSED' | 'HALTED' | 'BUILDING' | 'ERROR' | 'PASSED' | 'FAILED' | 'STOPPED' | 'UNKNOWN'",
        'sort?': "'creator.uuid' | 'created_on' | 'run_creation_date'",
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'pagelen?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(PaginatedPipelinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelines: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        'merge_defaults?': 'boolean',
        'target_branch_to_create?': 'string',
        body: PipelineSchema,
      }),
    )
    .output(PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigCaches: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(PaginatedPipelineCachesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCaches: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', cache_uuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUri: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', cache_uuid: 'string' }))
    .output(PipelineCacheContentUriSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigRunners: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(PaginatedPipelineRunnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigRunners: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(PipelineRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', runner_uuid: 'string' }))
    .output(PipelineRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', runner_uuid: 'string' }))
    .output(PipelineRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigRunnersRunnerUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', runner_uuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', pipeline_uuid: 'string' }))
    .output(PipelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidSteps: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', pipeline_uuid: 'string' }))
    .output(PaginatedPipelineStepsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuid: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
      }),
    )
    .output(PipelineStepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLog: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuid: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
        log_uuid: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReports: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        pipeline_uuid: 'string',
        step_uuid: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCases:
    t.procedure
      .input(
        type({
          workspace: 'string',
          repo_slug: 'string',
          pipeline_uuid: 'string',
          step_uuid: 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasons:
    t.procedure
      .input(
        type({
          workspace: 'string',
          repo_slug: 'string',
          pipeline_uuid: 'string',
          step_uuid: 'string',
          test_case_uuid: 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipeline: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', pipeline_uuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfig: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(PipelinesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfig: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', body: PipelinesConfigSchema }))
    .output(PipelinesConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumber: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', body: PipelineBuildNumberSchema }))
    .output(PipelineBuildNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedules: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(PaginatedPipelineSchedulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigSchedules: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        body: PipelineSchedulePostRequestBodySchema,
      }),
    )
    .output(PipelineScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', schedule_uuid: 'string' }))
    .output(PipelineScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        schedule_uuid: 'string',
        body: PipelineSchedulePutRequestBodySchema,
      }),
    )
    .output(PipelineScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', schedule_uuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutions: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', schedule_uuid: 'string' }))
    .output(PaginatedPipelineScheduleExecutionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(PipelineSshKeyPairSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', body: PipelineSshKeyPairSchema }))
    .output(PipelineSshKeyPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHosts: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(PaginatedPipelineKnownHostsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHosts: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', body: PipelineKnownHostSchema }))
    .output(PipelineKnownHostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', known_host_uuid: 'string' }))
    .output(PipelineKnownHostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        known_host_uuid: 'string',
        body: PipelineKnownHostSchema,
      }),
    )
    .output(PipelineKnownHostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', known_host_uuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigVariables: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string' }))
    .output(PaginatedPipelineVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigVariables: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', variable_uuid: 'string' }))
    .output(PipelineVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        variable_uuid: 'string',
        body: PipelineVariableSchema,
      }),
    )
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(type({ workspace: 'string', repo_slug: 'string', variable_uuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    )
    .output(ApplicationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        app_key: 'string',
        property_name: 'string',
        '_attributes?': type("'public' | 'read_only'").array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequests: t.procedure
    .input(
      type({
        repo_slug: 'string',
        workspace: 'string',
        'state?': "'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED'",
      }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequests: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', body: PullrequestSchema }))
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsActivity: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestId: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .output(PullrequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestId: t.procedure
    .input(
      type({
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
        body: PullrequestSchema,
      }),
    )
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivity: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApprove: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .output(ParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApprove: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdComments: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .output(PaginatedPullrequestCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdComments: t.procedure
    .input(
      type({
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
        body: PullrequestCommentSchema,
      }),
    )
    .output(PullrequestCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
      }),
    )
    .output(PullrequestCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
        body: PullrequestCommentSchema,
      }),
    )
    .output(PullrequestCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolve: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
      }),
    )
    .output(CommentResolutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdResolve: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommits: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdConflicts: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDecline: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiff: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstat: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMerge: t.procedure
    .input(
      type({
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
        'async?': 'boolean',
        type: 'string',
        'message?': type('string').describe(
          'The commit message that will be used on the resulting commit. Note that the size of the message is limited to 128 KiB.',
        ),
        'close_source_branch?': type('boolean').describe(
          'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
        ),
        'merge_strategy?': type(
          "'merge_commit' | 'squash' | 'fast_forward' | 'squash_fast_forward' | 'rebase_fast_forward' | 'rebase_merge'",
        ).describe('The merge strategy that will be used to merge the pull request.'),
      }),
    )
    .output(PullrequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskId: t.procedure
    .input(
      type({
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        task_id: 'string',
        workspace: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeabilityChecks: t.procedure
    .input(
      type({
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
        'q?': 'string',
      }),
    )
    .output(PullrequestMergeabilityChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatch: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChanges: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .output(ParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChanges: t.procedure
    .input(type({ pull_request_id: 'number.integer', repo_slug: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatuses: t.procedure
    .input(
      type({
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
        'q?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PaginatedCommitstatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasks: t.procedure
    .input(
      type({
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
        'q?': 'string',
        'sort?': 'string',
        'pagelen?': 'number.integer',
      }),
    )
    .output(PaginatedTasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasks: t.procedure
    .input(
      type({
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        workspace: 'string',
        content: type({
          raw: type('string').describe('The task contents'),
          '+': 'reject',
        }).describe('task raw content'),
        'comment?': CommentSchema,
        'pending?': 'boolean',
      }),
    )
    .output(PullrequestCommentTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskId: t.procedure
    .input(
      type({
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        task_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workspace: 'string',
      }),
    )
    .output(PullrequestCommentTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskId: t.procedure
    .input(
      type({
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        task_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workspace: 'string',
        'content?': type({
          raw: type('string').describe('The task contents'),
          '+': 'reject',
        }).describe('task raw content'),
        'state?': "'RESOLVED' | 'UNRESOLVED'",
      }),
    )
    .output(PullrequestCommentTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdTasksTaskId: t.procedure
    .input(
      type({
        pull_request_id: 'number.integer',
        repo_slug: 'string',
        task_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workspace: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        pullrequest_id: 'string',
        app_key: 'string',
        property_name: 'string',
      }),
    )
    .output(ApplicationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_slug: 'string',
        pullrequest_id: 'string',
        app_key: 'string',
        property_name: 'string',
        '_attributes?': type("'public' | 'read_only'").array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName:
    t.procedure
      .input(
        type({
          workspace: 'string',
          repo_slug: 'string',
          pullrequest_id: 'string',
          app_key: 'string',
          property_name: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugRefs: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', 'q?': 'string', 'sort?': 'string' }))
    .output(PaginatedRefsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsBranches: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', 'q?': 'string', 'sort?': 'string' }))
    .output(PaginatedBranchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugRefsBranches: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(BranchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsBranchesName: t.procedure
    .input(type({ name: 'string', repo_slug: 'string', workspace: 'string' }))
    .output(BranchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugRefsBranchesName: t.procedure
    .input(type({ name: 'string', repo_slug: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsTags: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', 'q?': 'string', 'sort?': 'string' }))
    .output(PaginatedTagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugRefsTags: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', body: TagSchema }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsTagsName: t.procedure
    .input(type({ name: 'string', repo_slug: 'string', workspace: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugRefsTagsName: t.procedure
    .input(type({ name: 'string', repo_slug: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugSrc: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', 'format?': "'meta'" }))
    .output(PaginatedTreeentriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugSrc: t.procedure
    .input(
      type({
        repo_slug: 'string',
        workspace: 'string',
        'message?': 'string',
        'author?': 'string',
        'parents?': 'string',
        'files?': 'string',
        'branch?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugSrcCommitPath: t.procedure
    .input(
      type({
        commit: 'string',
        path: 'string',
        repo_slug: 'string',
        workspace: 'string',
        'format?': "'meta' | 'rendered'",
        'q?': 'string',
        'sort?': 'string',
        'max_depth?': 'number.integer',
      }),
    )
    .output(PaginatedTreeentriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugWatchers: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string' }))
    .output(PaginatedAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
