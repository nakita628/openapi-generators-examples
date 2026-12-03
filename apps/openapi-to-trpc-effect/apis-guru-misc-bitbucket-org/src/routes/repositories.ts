import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AccountSchema,
  ApplicationPropertySchema,
  BranchSchema,
  BranchingModelSchema,
  BranchingModelSettingsSchema,
  BranchrestrictionSchema,
  CommitCommentSchema,
  CommitSchema,
  CommitstatusSchema,
  ComponentSchema,
  DeployKeySchema,
  DeploymentEnvironmentSchema,
  DeploymentSchema,
  DeploymentVariableSchema,
  EffectiveRepoBranchingModelSchema,
  ErrorSchema,
  IssueChangeSchema,
  IssueCommentSchema,
  IssueJobStatusSchema,
  IssueSchema,
  MilestoneSchema,
  PaginatedAccountsSchema,
  PaginatedAnnotationsSchema,
  PaginatedBranchesSchema,
  PaginatedBranchrestrictionsSchema,
  PaginatedChangesetSchema,
  PaginatedCommitCommentsSchema,
  PaginatedCommitstatusesSchema,
  PaginatedComponentsSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedDeployKeysSchema,
  PaginatedDeploymentVariableSchema,
  PaginatedDeploymentsSchema,
  PaginatedDiffstatsSchema,
  PaginatedEnvironmentsSchema,
  PaginatedFilesSchema,
  PaginatedIssueAttachmentsSchema,
  PaginatedIssueCommentsSchema,
  PaginatedIssuesSchema,
  PaginatedLogEntriesSchema,
  PaginatedMilestonesSchema,
  PaginatedPipelineCachesSchema,
  PaginatedPipelineKnownHostsSchema,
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
  PaginatedTreeentriesSchema,
  PaginatedVersionsSchema,
  PaginatedWebhookSubscriptionsSchema,
  ParticipantSchema,
  PipelineBuildNumberSchema,
  PipelineCacheContentUriSchema,
  PipelineKnownHostSchema,
  PipelineScheduleSchema,
  PipelineSchema,
  PipelineSshKeyPairSchema,
  PipelineStepSchema,
  PipelineVariableSchema,
  PipelinesConfigSchema,
  PullrequestCommentSchema,
  PullrequestSchema,
  ReportAnnotationSchema,
  ReportSchema,
  RepositoryGroupPermissionSchema,
  RepositoryInheritanceStateSchema,
  RepositorySchema,
  RepositoryUserPermissionSchema,
  TagSchema,
  VersionSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  getRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.Literals(['admin', 'contributor', 'member', 'owner'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRepositoriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          role: Schema.optionalKey(Schema.Literals(['admin', 'contributor', 'member', 'owner'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRepositoriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: RepositorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: RepositorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          redirect_to: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchRestrictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          kind: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedBranchrestrictionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugBranchRestrictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: BranchrestrictionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchrestrictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchrestrictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: BranchrestrictionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchrestrictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugBranchRestrictionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchingModel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchingModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugBranchingModelSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchingModelSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugBranchingModelSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchingModelSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParticipantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedCommitCommentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: CommitCommentSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.check(Schema.isInt()),
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.check(Schema.isInt()),
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: CommitCommentSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.check(Schema.isInt()),
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
          _attributes: Schema.optionalKey(Schema.Array(Schema.Literals(['public', 'read_only']))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitPullrequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pagelen: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPullrequestsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedReportsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
          body: ReportSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAnnotationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
          body: Schema.Array(ReportAnnotationSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReportAnnotationSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
          annotationId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportAnnotationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
          annotationId: Schema.String,
          body: ReportAnnotationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportAnnotationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
          annotationId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedCommitstatusesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuild: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: CommitstatusSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitstatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          key: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitstatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          key: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: CommitstatusSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitstatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedChangesetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedChangesetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugCommitsRevision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedChangesetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugCommitsRevision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedChangesetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedComponentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugComponentsComponentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          component_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ComponentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDefaultReviewers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAccountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          target_username: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          target_username: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          target_username: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDeployKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDeployKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeployKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeployKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeployKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDeployKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDeploymentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          deployment_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDeploymentVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariables:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            workspace: Schema.String,
            repo_slug: Schema.String,
            environment_uuid: Schema.String,
            body: DeploymentVariableSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(DeploymentVariableSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuid:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            workspace: Schema.String,
            repo_slug: Schema.String,
            environment_uuid: Schema.String,
            variable_uuid: Schema.String,
            body: DeploymentVariableSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(DeploymentVariableSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuid:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            workspace: Schema.String,
            repo_slug: Schema.String,
            environment_uuid: Schema.String,
            variable_uuid: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugDiffSpec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          spec: Schema.String,
          workspace: Schema.String,
          context: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          ignore_whitespace: Schema.optionalKey(Schema.Boolean),
          binary: Schema.optionalKey(Schema.Boolean),
          renames: Schema.optionalKey(Schema.Boolean),
          merge: Schema.optionalKey(Schema.Boolean),
          topic: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDiffstatSpec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_whitespace: Schema.optionalKey(Schema.Boolean),
          merge: Schema.optionalKey(Schema.Boolean),
          path: Schema.optionalKey(Schema.String),
          renames: Schema.optionalKey(Schema.Boolean),
          repo_slug: Schema.String,
          spec: Schema.String,
          topic: Schema.optionalKey(Schema.Boolean),
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDiffstatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDownloads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugDownloads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugDownloadsFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugDownloadsFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEffectiveBranchingModel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EffectiveRepoBranchingModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDefaultReviewerAndTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedEnvironmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          body: DeploymentEnvironmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentEnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentEnvironmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugFilehistoryCommitPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          path: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          renames: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedFilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugForks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          role: Schema.optionalKey(Schema.Literals(['admin', 'contributor', 'member', 'owner'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRepositoriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugForks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: RepositorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedWebhookSubscriptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, uid: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, uid: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugHooksUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, uid: Schema.String, workspace: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedIssuesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String, body: IssueSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssuesExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          include_attachments: Schema.optionalKey(Schema.Boolean),
          project_key: Schema.optionalKey(Schema.String),
          project_name: Schema.optionalKey(Schema.String),
          send_email: Schema.optionalKey(Schema.Boolean),
          type: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesExportRepoNameIssuesTaskIdZip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_name: Schema.String,
          repo_slug: Schema.String,
          task_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueJobStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueJobStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssuesImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueJobStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugIssuesIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugIssuesIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedIssueAttachmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          path: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          path: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedLogEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssuesIssueIdChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          changes: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                assignee: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.optionalKey(Schema.String),
                      old: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                ),
                component: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.optionalKey(Schema.String),
                      old: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                ),
                content: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.optionalKey(Schema.String),
                      old: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                ),
                kind: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.optionalKey(Schema.String),
                      old: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                ),
                milestone: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.optionalKey(Schema.String),
                      old: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                ),
                priority: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.optionalKey(Schema.String),
                      old: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                ),
                state: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.optionalKey(Schema.String),
                      old: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                ),
                title: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.optionalKey(Schema.String),
                      old: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                ),
                version: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      new: Schema.optionalKey(Schema.String),
                      old: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['new', 'old'].includes(key)),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'assignee',
                    'component',
                    'content',
                    'kind',
                    'milestone',
                    'priority',
                    'state',
                    'title',
                    'version',
                  ].includes(key),
                ),
              ),
            ),
          ),
          created_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          issue: Schema.optionalKey(IssueSchema),
          links: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                issue: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      href: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      name: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                      ),
                    )
                    .annotate({ description: 'A link to a resource related to this object.' }),
                ),
                self: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      href: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      name: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['href', 'name'].includes(key)),
                      ),
                    )
                    .annotate({ description: 'A link to a resource related to this object.' }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['issue', 'self'].includes(key)),
              ),
            ),
          ),
          message: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                html: Schema.optionalKey(
                  Schema.String.annotate({ description: "The user's content rendered as HTML." }),
                ),
                markup: Schema.optionalKey(
                  Schema.Literals(['markdown', 'creole', 'plaintext']).annotate({
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  }),
                ),
                raw: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The text as it was typed by a user.' }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['html', 'markup', 'raw'].includes(key)),
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          type: Schema.String,
          user: Schema.optionalKey(AccountSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdChangesChangeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          change_id: Schema.String,
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueChangeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedIssueCommentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugIssuesIssueIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: IssueCommentSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.check(Schema.isInt()),
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.check(Schema.isInt()),
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: IssueCommentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.check(Schema.isInt()),
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdVote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErrorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugIssuesIssueIdVote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdVote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugIssuesIssueIdWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErrorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugIssuesIssueIdWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMergeBaseRevspec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          revspec: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMilestones: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedMilestonesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugMilestonesMilestoneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          milestone_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MilestoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugOverrideSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositoryInheritanceStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugOverrideSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPatchSpec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, spec: Schema.String, workspace: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRepositoryGroupPermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositoryGroupPermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositoryGroupPermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRepositoryUserPermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositoryUserPermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositoryUserPermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCaches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String, name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigCaches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPipelineCachesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          cache_uuid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUri: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          cache_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineCacheContentUriSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPipelinesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String, body: PipelineSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidSteps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPipelineStepsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineStepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
          log_uuid: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCases:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            workspace: Schema.String,
            repo_slug: Schema.String,
            pipeline_uuid: Schema.String,
            step_uuid: Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasons:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            workspace: Schema.String,
            repo_slug: Schema.String,
            pipeline_uuid: Schema.String,
            step_uuid: Schema.String,
            test_case_uuid: Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelinesConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          body: PipelinesConfigSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelinesConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          body: PipelineBuildNumberSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineBuildNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPipelineSchedulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          body: PipelineScheduleSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
          body: PipelineScheduleSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPipelineScheduleExecutionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineSshKeyPairSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          body: PipelineSshKeyPairSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineSshKeyPairSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPair: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPipelineKnownHostsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          body: PipelineKnownHostSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineKnownHostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          known_host_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineKnownHostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          known_host_uuid: Schema.String,
          body: PipelineKnownHostSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineKnownHostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          known_host_uuid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPipelineVariablesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPipelinesConfigVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          body: PipelineVariableSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          variable_uuid: Schema.String,
          body: PipelineVariableSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
          _attributes: Schema.optionalKey(Schema.Array(Schema.Literals(['public', 'read_only']))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          state: Schema.optionalKey(Schema.Literals(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPullrequestsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: PullrequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullrequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullrequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: PullrequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullrequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParticipantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPullrequestCommentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: PullrequestCommentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullrequestCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.check(Schema.isInt()),
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullrequestCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.check(Schema.isInt()),
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
          body: PullrequestCommentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullrequestCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.check(Schema.isInt()),
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullrequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
          async: Schema.optionalKey(Schema.Boolean),
          close_source_branch: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
            }),
          ),
          merge_strategy: Schema.Literals(['merge_commit', 'squash', 'fast_forward'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('merge_commit')))
            .annotate({
              description: 'The merge strategy that will be used to merge the pull request.',
            }),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The commit message that will be used on the resulting commit.',
            }),
          ),
          type: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullrequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          task_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParticipantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.Number.check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedCommitstatusesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pullrequest_id: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pullrequest_id: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
          _attributes: Schema.optionalKey(Schema.Array(Schema.Literals(['public', 'read_only']))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            workspace: Schema.String,
            repo_slug: Schema.String,
            pullrequest_id: Schema.String,
            app_key: Schema.String,
            property_name: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRepositoriesWorkspaceRepoSlugRefs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRefsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedBranchesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugRefsBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsBranchesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugRefsBranchesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedTagsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugRefsTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String, body: TagSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugRefsTagsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesWorkspaceRepoSlugRefsTagsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugSrc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          format: Schema.optionalKey(Schema.Literal('meta')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedTreeentriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesWorkspaceRepoSlugSrc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          workspace: Schema.String,
          message: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          parents: Schema.optionalKey(Schema.String),
          files: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugSrcCommitPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          path: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
          format: Schema.optionalKey(Schema.Literals(['meta', 'rendered'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          max_depth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedTreeentriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedVersionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          version_id: Schema.Number.check(Schema.isInt()),
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesWorkspaceRepoSlugWatchers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAccountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
