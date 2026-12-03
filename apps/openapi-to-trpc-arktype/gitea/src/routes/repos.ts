import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionArtifactSchema,
  ActionArtifactsResponseSchema,
  ActionRunnerSchema,
  ActionRunnersResponseSchema,
  ActionTaskResponseSchema,
  ActionVariableSchema,
  ActionWorkflowJobSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowResponseSchema,
  ActionWorkflowRunSchema,
  ActionWorkflowRunsResponseSchema,
  ActionWorkflowSchema,
  ActivitySchema,
  AnnotatedTagSchema,
  AttachmentSchema,
  BranchProtectionMergeQueueOptionSchema,
  BranchProtectionSchema,
  BranchSchema,
  ChangeFileOperationSchema,
  ChangedFileSchema,
  CodeSearchResultsSchema,
  CombinedStatusSchema,
  CommentSchema,
  CommitDateOptionsSchema,
  CommitSchema,
  CommitStatusSchema,
  CommitStatusStateSchema,
  CompareSchema,
  ContentsExtResponseSchema,
  ContentsResponseSchema,
  CreateHookOptionConfigSchema,
  CreatePullReviewCommentSchema,
  DeployKeySchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  FileDeleteResponseSchema,
  FileResponseSchema,
  FilesResponseSchema,
  GitBlobResponseSchema,
  GitHookSchema,
  GitTreeResponseSchema,
  HookDeliverySchema,
  HookSchema,
  IdentitySchema,
  InternalTrackerSchema,
  IssueConfigSchema,
  IssueConfigValidationSchema,
  IssueDeadlineSchema,
  IssueSchema,
  IssueTemplateSchema,
  LabelSchema,
  MakeLatestSchema,
  MergeQueueEntrySchema,
  MergeUpstreamResponseSchema,
  MigrateRepoOptionsSchema,
  MilestoneSchema,
  NewIssuePinsAllowedSchema,
  NoteSchema,
  NotificationThreadSchema,
  ProjectColumnSchema,
  ProjectSchema,
  ProjectWorkflowActionsSchema,
  ProjectWorkflowFiltersSchema,
  ProjectWorkflowSchema,
  PullRequestSchema,
  PullReviewCommentSchema,
  PullReviewSchema,
  PushMirrorSchema,
  ReactionSchema,
  ReferenceSchema,
  ReleaseSchema,
  RepoCollaboratorPermissionSchema,
  RepoWritePermissionSchema,
  RepositorySchema,
  ReviewStateTypeSchema,
  RunDetailsSchema,
  SearchResultsSchema,
  SecretSchema,
  StateTypeSchema,
  TagProtectionSchema,
  TagSchema,
  TeamSchema,
  TimelineCommentSchema,
  TopicNameSchema,
  TrackedTimeSchema,
  UserSchema,
  WatchInfoSchema,
  WikiCommitListSchema,
  WikiPageMetaDataSchema,
  WikiPageSchema,
} from '../components'

const t = initTRPC.create()

export const reposRouter = t.router({
  getReposIssuesSearch: t.procedure
    .input(
      type({
        'state?': "'open' | 'closed' | 'all'",
        'labels?': 'string',
        'milestones?': 'string',
        'q?': 'string',
        'type?': "'issues' | 'pulls'",
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'assigned?': 'boolean',
        'created?': 'boolean',
        'mentioned?': 'boolean',
        'review_requested?': 'boolean',
        'reviewed?': 'boolean',
        'owner?': 'string',
        'created_by?': 'string',
        'team?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(type(IssueSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposMigrate: t.procedure
    .input(MigrateRepoOptionsSchema)
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposSearch: t.procedure
    .input(
      type({
        'q?': 'string',
        'topic?': 'boolean',
        'includeDesc?': 'boolean',
        'uid?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'priority_owner_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'team_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'starredBy?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'private?': 'boolean',
        'is_private?': 'boolean',
        'template?': 'boolean',
        'archived?': 'boolean',
        'mode?': 'string',
        'exclusive?': 'boolean',
        'sort?': 'string',
        'order?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepo: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepo: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepo: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'allow_fast_forward_only_merge?': type('boolean').describe(
          'either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.',
        ),
        'allow_manual_merge?': type('boolean').describe(
          'either `true` to allow mark pr as merged manually, or `false` to prevent it.',
        ),
        'allow_merge_commits?': type('boolean').describe(
          'either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
        ),
        'allow_merge_update?': type('boolean').describe(
          'either `true` to allow updating pull request branch by merge, or `false` to prevent it.',
        ),
        'allow_rebase?': type('boolean').describe(
          'either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
        ),
        'allow_rebase_explicit?': type('boolean').describe(
          'either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.',
        ),
        'allow_rebase_update?': type('boolean').describe(
          'either `true` to allow updating pull request branch by rebase, or `false` to prevent it.',
        ),
        'allow_squash_merge?': type('boolean').describe(
          'either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
        ),
        'archived?': type('boolean').describe('set to `true` to archive this repository.'),
        'autodetect_manual_merge?': type('boolean').describe(
          'either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.',
        ),
        'default_allow_maintainer_edit?': type('boolean').describe(
          'set to `true` to allow edits from maintainers by default',
        ),
        'default_branch?': type('string').describe('sets the default branch for this repository.'),
        'default_delete_branch_after_merge?': type('boolean').describe(
          'set to `true` to delete pr branch after merge by default',
        ),
        'default_merge_style?': type('string').describe(
          'set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", or "fast-forward-only".',
        ),
        'default_update_style?': type('string').describe(
          'set to an update style to be used by this repository: "merge" or "rebase".',
        ),
        'description?': type('string').describe('a short description of the repository.'),
        'enable_prune?': type('boolean').describe(
          'enable prune - remove obsolete remote-tracking references when mirroring',
        ),
        'external_tracker?': ExternalTrackerSchema,
        'external_wiki?': ExternalWikiSchema,
        'has_actions?': type('boolean').describe(
          'either `true` to enable actions unit, or `false` to disable them.',
        ),
        'has_code?': type('boolean').describe(
          'either `true` to enable code for this repository or `false` to disable it.',
        ),
        'has_issues?': type('boolean').describe(
          'either `true` to enable issues for this repository or `false` to disable them.',
        ),
        'has_packages?': type('boolean').describe(
          'either `true` to enable packages unit, or `false` to disable them.',
        ),
        'has_projects?': type('boolean').describe(
          'either `true` to enable project unit, or `false` to disable them.',
        ),
        'has_pull_requests?': type('boolean').describe(
          'either `true` to allow pull requests, or `false` to prevent pull request.',
        ),
        'has_releases?': type('boolean').describe(
          'either `true` to enable releases unit, or `false` to disable them.',
        ),
        'has_wiki?': type('boolean').describe(
          'either `true` to enable the wiki for this repository or `false` to disable it.',
        ),
        'ignore_whitespace_conflicts?': type('boolean').describe(
          'either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.',
        ),
        'internal_tracker?': InternalTrackerSchema,
        'mirror_interval?': type('string').describe(
          'set to a string like `8h30m0s` to set the mirror interval time',
        ),
        'mirror_password?': type('string').describe(
          'authentication password for the remote repository (mirrors)',
        ),
        'mirror_token?': type('string').describe(
          'authentication token for the remote repository (mirrors)',
        ),
        'mirror_username?': type('string').describe(
          'authentication username for the remote repository (mirrors)',
        ),
        'name?': type('string').describe('name of the repository'),
        'private?': type('boolean').describe(
          'either `true` to make the repository private or `false` to make it public.\nNote: you will get a 422 error if the organization restricts changing repository visibility to organization\nowners and a non-owner tries to change the value of private.',
        ),
        'projects_mode?': type('string').describe(
          '`repo` to only allow repo-level projects, `owner` to only allow owner projects, `all` to allow both.',
        ),
        'pull_requests_creation_restriction?': type('string').describe(
          'who is allowed to create pull requests: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
        ),
        'squash_merge_commit_message?': type('string').describe(
          'set the default squash merge commit message body: "PR_BODY", "COMMIT_MESSAGES", or "BLANK".',
        ),
        'template?': type('boolean').describe(
          'either `true` to make this repository a template or `false` to make it a normal repository',
        ),
        'website?': type('string').describe('a URL with more information about the repository.'),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifacts: t.procedure
    .input(type({ owner: 'string', repo: 'string', 'name?': 'string' }))
    .output(ActionArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifactsArtifactId: t.procedure
    .input(type({ owner: 'string', repo: 'string', artifact_id: 'string' }))
    .output(ActionArtifactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsArtifactsArtifactId: t.procedure
    .input(type({ owner: 'string', repo: 'string', artifact_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifactsArtifactIdZip: t.procedure
    .input(type({ owner: 'string', repo: 'string', artifact_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobs: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'status?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'sort?': 'string',
        'order?': 'string',
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobsJobId: t.procedure
    .input(type({ owner: 'string', repo: 'string', job_id: 'string' }))
    .output(ActionWorkflowJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobsJobIdLogs: t.procedure
    .input(type({ owner: 'string', repo: 'string', job_id: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunners: t.procedure
    .input(type({ owner: 'string', repo: 'string', 'disabled?': 'boolean' }))
    .output(ActionRunnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunnersRegistrationToken: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(type({ owner: 'string', repo: 'string', runner_id: 'string' }))
    .output(ActionRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(type({ owner: 'string', repo: 'string', runner_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(type({ owner: 'string', repo: 'string', runner_id: 'string', disabled: 'boolean' }))
    .output(ActionRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRuns: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'event?': 'string',
        'branch?': 'string',
        'status?': 'string',
        'actor?': 'string',
        'head_sha?': 'string',
        'exclude_pull_requests?': 'boolean',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(ActionWorkflowRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRun: t.procedure
    .input(type({ owner: 'string', repo: 'string', run: 'number.integer' }))
    .output(ActionWorkflowRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsRunsRun: t.procedure
    .input(type({ owner: 'string', repo: 'string', run: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunApprove: t.procedure
    .input(type({ owner: 'string', repo: 'string', run: 'number.integer' }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunArtifacts: t.procedure
    .input(type({ owner: 'string', repo: 'string', run: 'number.integer', 'name?': 'string' }))
    .output(ActionArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunAttemptsAttempt: t.procedure
    .input(
      type({ owner: 'string', repo: 'string', run: 'number.integer', attempt: 'number.integer' }),
    )
    .output(ActionWorkflowRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunAttemptsAttemptJobs: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        run: 'number.integer',
        attempt: 'number.integer',
        'status?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunCancel: t.procedure
    .input(type({ owner: 'string', repo: 'string', run: 'number.integer' }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunForceCancel: t.procedure
    .input(type({ owner: 'string', repo: 'string', run: 'number.integer' }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunJobs: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        run: 'number.integer',
        'status?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'sort?': 'string',
        'order?': 'string',
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunJobsJobIdRerun: t.procedure
    .input(
      type({ owner: 'string', repo: 'string', run: 'number.integer', job_id: 'number.integer' }),
    )
    .output(ActionWorkflowJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunLogs: t.procedure
    .input(type({ owner: 'string', repo: 'string', run: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunRerun: t.procedure
    .input(type({ owner: 'string', repo: 'string', run: 'number.integer' }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunRerunFailedJobs: t.procedure
    .input(type({ owner: 'string', repo: 'string', run: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsSecrets: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(SecretSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsSecretsSecretname: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        secretname: 'string',
        data: type('string').describe('Data of the secret to update'),
        'description?': type('string').describe('Description of the secret to update'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsSecretsSecretname: t.procedure
    .input(type({ owner: 'string', repo: 'string', secretname: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsTasks: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(ActionTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsVariables: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ActionVariableSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(type({ owner: 'string', repo: 'string', variablename: 'string' }))
    .output(ActionVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        variablename: 'string',
        'description?': type('string').describe('Description of the variable to update'),
        'name?': type('string').describe(
          "New name for the variable. If the field is empty, the variable name won't be updated.",
        ),
        value: type('string').describe('Value of the variable to update'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        variablename: 'string',
        'description?': type('string').describe('Description of the variable to create'),
        value: type('string').describe('Value of the variable to create'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(type({ owner: 'string', repo: 'string', variablename: 'string' }))
    .output(ActionVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflows: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(ActionWorkflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflowsWorkflowId: t.procedure
    .input(type({ owner: 'string', repo: 'string', workflow_id: 'string' }))
    .output(ActionWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsWorkflowsWorkflowIdDisable: t.procedure
    .input(type({ owner: 'string', repo: 'string', workflow_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsWorkflowsWorkflowIdDispatches: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        workflow_id: 'string',
        'return_run_details?': 'boolean',
        'scoped_workflow_source_repo_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'inputs?': type({ '[string]': 'string' }),
        ref: 'string',
      }),
    )
    .output(RunDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsWorkflowsWorkflowIdEnable: t.procedure
    .input(type({ owner: 'string', repo: 'string', workflow_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflowsWorkflowIdRuns: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        workflow_id: 'string',
        'event?': 'string',
        'branch?': 'string',
        'status?': 'string',
        'actor?': 'string',
        'head_sha?': 'string',
        'exclude_pull_requests?': 'boolean',
        'scoped_workflow_source_repo_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(ActionWorkflowRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActivitiesFeeds: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ActivitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoArchiveArchive: t.procedure
    .input(type({ owner: 'string', repo: 'string', archive: 'string', 'path?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoAssignees: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoAssigneesAssignee: t.procedure
    .input(type({ owner: 'string', repo: 'string', assignee: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoAvatar: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'image?': type('string').describe('image must be base64 encoded'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoAvatar: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchProtections: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(type(BranchProtectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranchProtections: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'approvals_whitelist_teams?': 'string[]',
        'approvals_whitelist_username?': 'string[]',
        'block_admin_merge_override?': 'boolean',
        'block_on_codeowner_reviews?': 'boolean',
        'block_on_official_review_requests?': 'boolean',
        'block_on_outdated_branch?': 'boolean',
        'block_on_rejected_reviews?': 'boolean',
        'branch_name?': 'string',
        'bypass_allowlist_teams?': 'string[]',
        'bypass_allowlist_usernames?': 'string[]',
        'deletion_allowlist_teams?': 'string[]',
        'deletion_allowlist_usernames?': 'string[]',
        'dismiss_stale_approvals?': 'boolean',
        'enable_approvals_whitelist?': 'boolean',
        'enable_bypass_allowlist?': 'boolean',
        'enable_deletion?': 'boolean',
        'enable_deletion_allowlist?': 'boolean',
        'enable_force_push?': 'boolean',
        'enable_force_push_allowlist?': type('boolean').describe(
          'EnableForcePushAllowlist only takes effect when enable_force_push is true',
        ),
        'enable_merge_whitelist?': 'boolean',
        'enable_push?': 'boolean',
        'enable_push_whitelist?': 'boolean',
        'enable_status_check?': 'boolean',
        'force_push_allowlist_deploy_keys?': 'boolean',
        'force_push_allowlist_teams?': 'string[]',
        'force_push_allowlist_usernames?': 'string[]',
        'ignore_stale_approvals?': 'boolean',
        'merge_queue?': BranchProtectionMergeQueueOptionSchema,
        'merge_whitelist_teams?': 'string[]',
        'merge_whitelist_usernames?': 'string[]',
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'protected_file_patterns?': 'string',
        'push_whitelist_deploy_keys?': 'boolean',
        'push_whitelist_teams?': 'string[]',
        'push_whitelist_usernames?': 'string[]',
        'require_merge_queue?': 'boolean',
        'require_signed_commits?': 'boolean',
        'required_approvals?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'rule_name?': 'string',
        'status_check_contexts?': 'string[]',
        'unprotected_file_patterns?': 'string',
      }),
    )
    .output(BranchProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranchProtectionsPriority: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchProtectionsName: t.procedure
    .input(type({ owner: 'string', repo: 'string', name: 'string' }))
    .output(BranchProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoBranchProtectionsName: t.procedure
    .input(type({ owner: 'string', repo: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoBranchProtectionsName: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        name: 'string',
        'approvals_whitelist_teams?': 'string[]',
        'approvals_whitelist_username?': 'string[]',
        'block_admin_merge_override?': 'boolean',
        'block_on_codeowner_reviews?': 'boolean',
        'block_on_official_review_requests?': 'boolean',
        'block_on_outdated_branch?': 'boolean',
        'block_on_rejected_reviews?': 'boolean',
        'bypass_allowlist_teams?': 'string[]',
        'bypass_allowlist_usernames?': 'string[]',
        'deletion_allowlist_teams?': 'string[]',
        'deletion_allowlist_usernames?': 'string[]',
        'dismiss_stale_approvals?': 'boolean',
        'enable_approvals_whitelist?': 'boolean',
        'enable_bypass_allowlist?': 'boolean',
        'enable_deletion?': 'boolean',
        'enable_deletion_allowlist?': 'boolean',
        'enable_force_push?': 'boolean',
        'enable_force_push_allowlist?': 'boolean',
        'enable_merge_whitelist?': 'boolean',
        'enable_push?': 'boolean',
        'enable_push_whitelist?': 'boolean',
        'enable_status_check?': 'boolean',
        'force_push_allowlist_deploy_keys?': 'boolean',
        'force_push_allowlist_teams?': 'string[]',
        'force_push_allowlist_usernames?': 'string[]',
        'ignore_stale_approvals?': 'boolean',
        'merge_queue?': BranchProtectionMergeQueueOptionSchema,
        'merge_whitelist_teams?': 'string[]',
        'merge_whitelist_usernames?': 'string[]',
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'protected_file_patterns?': 'string',
        'push_whitelist_deploy_keys?': 'boolean',
        'push_whitelist_teams?': 'string[]',
        'push_whitelist_usernames?': 'string[]',
        'require_merge_queue?': 'boolean',
        'require_signed_commits?': 'boolean',
        'required_approvals?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status_check_contexts?': 'string[]',
        'unprotected_file_patterns?': 'string',
      }),
    )
    .output(BranchProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranches: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'q?': 'string',
      }),
    )
    .output(type(BranchSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranches: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        new_branch_name: type('string').describe('Name of the branch to create'),
        'old_branch_name?': type('string').describe('Name of the old branch to create from'),
        'old_ref_name?': type('string').describe(
          'Name of the old branch/tag/commit to create from',
        ),
      }),
    )
    .output(BranchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchesBranch: t.procedure
    .input(type({ owner: 'string', repo: 'string', branch: 'string' }))
    .output(BranchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoBranchesBranch: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        branch: 'string',
        'force?': type('boolean').describe('Force update even if the change is not a fast-forward'),
        new_commit_id: type('string').describe(
          'New commit SHA (or any ref) the branch should point to',
        ),
        'old_commit_id?': type('string').describe(
          'Expected old commit SHA of the branch; if provided it must match the current tip',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoBranchesBranch: t.procedure
    .input(type({ owner: 'string', repo: 'string', branch: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoBranchesBranch: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        branch: 'string',
        name: type('string').describe('New branch name'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCodeSearch: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        q: 'string',
        'ref?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(CodeSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaborators: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaboratorsCollaborator: t.procedure
    .input(type({ owner: 'string', repo: 'string', collaborator: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoCollaboratorsCollaborator: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        collaborator: 'string',
        'permission?': RepoWritePermissionSchema.describe(
          'Permission level to grant the collaborator',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoCollaboratorsCollaborator: t.procedure
    .input(type({ owner: 'string', repo: 'string', collaborator: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaboratorsCollaboratorPermission: t.procedure
    .input(type({ owner: 'string', repo: 'string', collaborator: 'string' }))
    .output(RepoCollaboratorPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommits: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'sha?': 'string',
        'path?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'stat?': 'boolean',
        'verification?': 'boolean',
        'files?': 'boolean',
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'not?': 'string',
      }),
    )
    .output(type(CommitSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsRefStatus: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        ref: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(CombinedStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsRefStatuses: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        ref: 'string',
        'sort?': "'oldest' | 'recentupdate' | 'leastupdate' | 'leastindex' | 'highestindex'",
        'state?': "'pending' | 'success' | 'error' | 'failure' | 'warning'",
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(CommitStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsShaPull: t.procedure
    .input(type({ owner: 'string', repo: 'string', sha: 'string' }))
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCompareBasehead: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        basehead: 'string',
        'output?': "'diff' | 'patch'",
        'verification?': 'boolean',
        'files?': 'boolean',
      }),
    )
    .output(CompareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContents: t.procedure
    .input(type({ owner: 'string', repo: 'string', 'ref?': 'string' }))
    .output(type(ContentsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoContents: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'author?': IdentitySchema,
        'branch?': type('string').describe(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
        'committer?': IdentitySchema,
        'dates?': CommitDateOptionsSchema,
        files: type(ChangeFileOperationSchema).array().describe('list of file operations'),
        'force_push?': type('boolean').describe(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
        'message?': type('string').describe(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
        'new_branch?': type('string').describe(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
        'signoff?': type('boolean').describe(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
        ),
      }),
    )
    .output(FilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContentsExtFilepath: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        filepath: 'string',
        'ref?': 'string',
        'includes?': 'string',
      }),
    )
    .output(ContentsExtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContentsFilepath: t.procedure
    .input(type({ owner: 'string', repo: 'string', filepath: 'string', 'ref?': 'string' }))
    .output(ContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoContentsFilepath: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        filepath: 'string',
        'author?': IdentitySchema,
        'branch?': type('string').describe(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
        'committer?': IdentitySchema,
        content: type('string').describe('content must be base64 encoded'),
        'dates?': CommitDateOptionsSchema,
        'force_push?': type('boolean').describe(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
        'from_path?': type('string').describe(
          'from_path (optional) is the path of the original file which will be moved/renamed to the path in the URL',
        ),
        'message?': type('string').describe(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
        'new_branch?': type('string').describe(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
        'sha?': type('string').describe(
          'the blob ID (SHA) for the file that already exists to update, or leave it empty to create a new file',
        ),
        'signoff?': type('boolean').describe(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
        ),
      }),
    )
    .output(FileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoContentsFilepath: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        filepath: 'string',
        'author?': IdentitySchema,
        'branch?': type('string').describe(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
        'committer?': IdentitySchema,
        content: type('string').describe('content must be base64 encoded'),
        'dates?': CommitDateOptionsSchema,
        'force_push?': type('boolean').describe(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
        'message?': type('string').describe(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
        'new_branch?': type('string').describe(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
        'signoff?': type('boolean').describe(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
        ),
      }),
    )
    .output(FileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoContentsFilepath: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        filepath: 'string',
        'author?': IdentitySchema,
        'branch?': type('string').describe(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
        'committer?': IdentitySchema,
        'dates?': CommitDateOptionsSchema,
        'force_push?': type('boolean').describe(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
        'message?': type('string').describe(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
        'new_branch?': type('string').describe(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
        sha: type('string').describe('the blob ID (SHA) for the file to delete'),
        'signoff?': type('boolean').describe(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
        ),
      }),
    )
    .output(FileDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoDiffpatch: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'author?': IdentitySchema,
        'branch?': type('string').describe(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
        'committer?': IdentitySchema,
        content: 'string',
        'dates?': CommitDateOptionsSchema,
        'force_push?': type('boolean').describe(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
        'message?': type('string').describe(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
        'new_branch?': type('string').describe(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
        'signoff?': type('boolean').describe(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
        ),
      }),
    )
    .output(FileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoEditorconfigFilepath: t.procedure
    .input(type({ owner: 'string', repo: 'string', filepath: 'string', 'ref?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoFileContents: t.procedure
    .input(type({ owner: 'string', repo: 'string', 'ref?': 'string', body: 'string' }))
    .output(type(ContentsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoFileContents: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'ref?': 'string',
        'files?': type('string[]').describe('Files is the list of file paths to retrieve'),
      }),
    )
    .output(type(ContentsResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoForks: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(RepositorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoForks: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'name?': type('string').describe('name of the forked repository'),
        'organization?': type('string').describe(
          'organization name, if forking into an organization',
        ),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitBlobsSha: t.procedure
    .input(type({ owner: 'string', repo: 'string', sha: 'string' }))
    .output(GitBlobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitCommitsSha: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        sha: 'string',
        'stat?': 'boolean',
        'verification?': 'boolean',
        'files?': 'boolean',
      }),
    )
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitCommitsShaDiffType: t.procedure
    .input(type({ owner: 'string', repo: 'string', sha: 'string', diffType: "'diff' | 'patch'" }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitNotesSha: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        sha: 'string',
        'verification?': 'boolean',
        'files?': 'boolean',
      }),
    )
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitRefs: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(type(ReferenceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitRefsRef: t.procedure
    .input(type({ owner: 'string', repo: 'string', ref: 'string' }))
    .output(type(ReferenceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitTagsSha: t.procedure
    .input(type({ owner: 'string', repo: 'string', sha: 'string' }))
    .output(AnnotatedTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitTreesSha: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        sha: 'string',
        'recursive?': 'boolean',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(GitTreeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooks: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(HookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoHooks: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'active?': type('boolean').describe('Whether the webhook should be active upon creation'),
        'authorization_header?': type('string').describe(
          'Authorization header to include in webhook requests',
        ),
        'branch_filter?': type('string').describe(
          'Branch filter pattern to determine which branches trigger the webhook',
        ),
        config: CreateHookOptionConfigSchema,
        'events?': type('string[]').describe('List of events that will trigger this webhook'),
        'name?': type('string').describe('Optional human-readable name for the webhook'),
        type: type(
          "'dingtalk' | 'discord' | 'gitea' | 'gogs' | 'msteams' | 'slack' | 'telegram' | 'feishu' | 'wechatwork' | 'packagist'",
        ).describe('The type of the webhook to create'),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksGit: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(type(GitHookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksGitId: t.procedure
    .input(type({ owner: 'string', repo: 'string', id: 'string' }))
    .output(GitHookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoHooksGitId: t.procedure
    .input(type({ owner: 'string', repo: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoHooksGitId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: 'string',
        'content?': type('string').describe('Content is the new script content for the hook'),
      }),
    )
    .output(GitHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(HookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoHooksId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoHooksId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'active?': type('boolean').describe('Whether the webhook is active and will be triggered'),
        'authorization_header?': type('string').describe(
          'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
        ),
        'branch_filter?': type('string').describe(
          'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
        ),
        'config?': type({ '[string]': 'string' }).describe(
          'Configuration settings for the webhook',
        ),
        'events?': type('string[]').describe(
          'List of events that trigger this webhook, omitted or empty keeps the current events',
        ),
        'name?': type('string').describe('Optional human-readable name'),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksIdDeliveries: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(HookDeliverySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksIdDeliveriesUuid: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        uuid: 'string',
      }),
    )
    .output(HookDeliverySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoHooksIdTests: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ref?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueConfig: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(IssueConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueConfigValidate: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(IssueConfigValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueTemplates: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(type(IssueTemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssues: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'state?': "'closed' | 'open' | 'all'",
        'labels?': 'string',
        'q?': 'string',
        'type?': "'issues' | 'pulls'",
        'milestones?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string',
        'assigned_by?': 'string',
        'mentioned_by?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(IssueSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssues: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'assignee?': type('string').describe('deprecated'),
        'assignees?': 'string[]',
        'body?': 'string',
        'closed?': 'boolean',
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'labels?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('list of label ids'),
        'milestone?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('milestone id'),
        'projects?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('list of project ids'),
        'ref?': 'string',
        title: 'string',
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesComments: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(CommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: type('string').describe('Body is the updated comment text content'),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdAssets: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(AttachmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesCommentsIdAssets: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': 'string',
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').describe('Name is the new filename for the attachment'),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(ReactionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'content?': type('string').describe('The reaction content (e.g., emoji or reaction type)'),
      }),
    )
    .output(ReactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'content?': type('string').describe('The reaction content (e.g., emoji or reaction type)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesPinned: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(type(IssueSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndex: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(IssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndex: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesIndex: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'assignee?': type('string').describe('deprecated'),
        'assignees?': 'string[]',
        'body?': 'string',
        'content_version?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The current version of the issue content to detect conflicts during editing'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Deadline is the updated due date for the issue, use null or empty string to remove the deadline',
        ),
        'milestone?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'projects?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('list of project ids to set (replaces existing projects)'),
        'ref?': 'string',
        'state?': 'string',
        'title?': 'string',
        'unset_due_date?': 'boolean',
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssets: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(AttachmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexAssets: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': 'string',
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').describe('Name is the new filename for the attachment'),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexAssignees: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'assignees?': 'string[]',
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexAssignees: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'assignees?': 'string[]',
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssigneesAssignee: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        assignee: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(IssueSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(type({ owner: 'string', repo: 'string', index: 'string' }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(type({ owner: 'string', repo: 'string', index: 'string' }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexComments: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(CommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexComments: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: type('string').describe('Body is the comment text content'),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexCommentsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: 'number.integer',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesIndexCommentsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: 'number.integer',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: type('string').describe('Body is the updated comment text content'),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexDeadline: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Deadline is the updated due date for the issue or pull request, use null or empty string to remove the deadline',
        ),
      }),
    )
    .output(IssueDeadlineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(IssueSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(type({ owner: 'string', repo: 'string', index: 'string' }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(type({ owner: 'string', repo: 'string', index: 'string' }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(LabelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'labels?': type('unknown[]').describe(
          'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
        ),
      }),
    )
    .output(type(LabelSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'labels?': type('unknown[]').describe(
          'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
        ),
      }),
    )
    .output(type(LabelSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexLabelsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoIssuesIndexLock: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lock_reason?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexLock: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexPin: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexPin: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesIndexPinPosition: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        position: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ReactionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'content?': type('string').describe('The reaction content (e.g., emoji or reaction type)'),
      }),
    )
    .output(ReactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'content?': type('string').describe('The reaction content (e.g., emoji or reaction type)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexStopwatchDelete: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexStopwatchStart: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexStopwatchStop: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexSubscriptions: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexSubscriptionsCheck: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(WatchInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoIssuesIndexSubscriptionsUser: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexSubscriptionsUser: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexTimeline: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(TimelineCommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'user?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(TrackedTimeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        time: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('time in seconds'),
        'user_name?': type('string').describe(
          'username of the user who spent the time working on the issue (optional)',
        ),
      }),
    )
    .output(TrackedTimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexTimesId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoKeys: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'key_id?': 'number.integer',
        'fingerprint?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(DeployKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoKeys: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        key: type('string').describe('An armored SSH key to add'),
        'read_only?': type('boolean').describe(
          'Describe if the key has only read access or read/write',
        ),
        title: type('string').describe('Title of the key to add'),
      }),
    )
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoKeysTokens: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'read_only?': type('boolean').describe(
          'Describe if the token has only read access or read/write',
        ),
        title: type('string').describe('Title of the token to add'),
      }),
    )
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoKeysId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoKeysId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLabels: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(LabelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoLabels: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        color: 'string',
        'description?': type('string').describe(
          "Description provides additional context about the label's purpose",
        ),
        'exclusive?': 'boolean',
        'is_archived?': 'boolean',
        name: type('string').describe('Name is the display name for the new label'),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLabelsId: t.procedure
    .input(type({ owner: 'string', repo: 'string', id: 'string' }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoLabelsId: t.procedure
    .input(type({ owner: 'string', repo: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoLabelsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: 'string',
        'color?': 'string',
        'description?': type('string').describe(
          "Description provides additional context about the label's purpose",
        ),
        'exclusive?': 'boolean',
        'is_archived?': 'boolean',
        'name?': type('string').describe('Name is the new display name for the label'),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLanguages: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLicenses: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMediaFilepath: t.procedure
    .input(type({ owner: 'string', repo: 'string', filepath: 'string', 'ref?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMergeQueueBranch: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        branch: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(MergeQueueEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoMergeQueueBranch: t.procedure
    .input(type({ owner: 'string', repo: 'string', branch: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMergeUpstream: t.procedure
    .input(type({ owner: 'string', repo: 'string', 'branch?': 'string', 'ff_only?': 'boolean' }))
    .output(MergeUpstreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMilestones: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'state?': 'string',
        'name?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(MilestoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMilestones: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'description?': type('string').describe('Description provides details about the milestone'),
        'due_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Deadline is the due date for the milestone'),
        'state?': StateTypeSchema.describe('State indicates the initial state of the milestone'),
        'title?': type('string').describe('Title is the title of the new milestone'),
      }),
    )
    .output(MilestoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMilestonesId: t.procedure
    .input(type({ owner: 'string', repo: 'string', id: 'string' }))
    .output(MilestoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoMilestonesId: t.procedure
    .input(type({ owner: 'string', repo: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoMilestonesId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: 'string',
        'description?': type('string').describe(
          'Description provides updated details about the milestone',
        ),
        'due_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Deadline is the due date for the milestone, use null or empty string to remove the deadline',
        ),
        'state?': StateTypeSchema.describe('State indicates the updated state of the milestone'),
        'title?': type('string').describe('Title is the updated title of the milestone'),
      }),
    )
    .output(MilestoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMirrorSync: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoNewPinAllowed: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(NewIssuePinsAllowedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoNotifications: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'all?': 'boolean',
        'status-types?': 'string[]',
        'subject-type?': type("'issue' | 'pull' | 'commit' | 'repository'").array(),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(NotificationThreadSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoNotifications: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'all?': 'string',
        'status-types?': 'string[]',
        'to-status?': 'string',
        'last_read_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(NotificationThreadSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjects: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'state?': "'open' | 'closed' | 'all'",
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ProjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjects: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
        'description?': 'string',
        'template_type?': type('string').describe(
          'Template type: "none", "basic_kanban" or "bug_triage"',
        ),
        title: 'string',
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoProjectsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
        'description?': 'string',
        'state?': StateTypeSchema,
        'title?': 'string',
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdColumns: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ProjectColumnSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumns: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
        title: 'string',
      }),
    )
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsMove: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Every column ID of the project, in the desired left-to-right order'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectColumnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
        'sorting?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Position of the column within the project, between -128 and 127'),
        'title?': 'string',
      }),
    )
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsColumnIdDefault: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdColumnsColumnIdIssues: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(IssueSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdIssuesIssueIdMove: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Target column to move the issue into'),
        'sorting?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdWorkflows: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ProjectWorkflowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdWorkflows: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'actions?': ProjectWorkflowActionsSchema,
        'enabled?': type('boolean').describe('defaults to true'),
        event: 'string',
        'filters?': ProjectWorkflowFiltersSchema,
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'actions?': ProjectWorkflowActionsSchema,
        'enabled?': 'boolean',
        'filters?': ProjectWorkflowFiltersSchema,
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPulls: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'base_branch?': 'string',
        'state?': "'open' | 'closed' | 'all'",
        'sort?':
          "'oldest' | 'recentupdate' | 'recentclose' | 'leastupdate' | 'mostcomment' | 'leastcomment' | 'priority'",
        'milestone?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'labels?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
        'poster?': 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 0',
      }),
    )
    .output(type(PullRequestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPulls: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'allow_maintainer_edit?': type('boolean').describe(
          'Whether maintainers can edit the pull request',
        ),
        'assignee?': type('string').describe('The primary assignee username'),
        'assignees?': type('string[]').describe('The list of assignee usernames'),
        'base?': type('string').describe('The base branch for the pull request'),
        'body?': type('string').describe('The description body of the pull request'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'head?': type('string').describe(
          "The head branch for the pull request, it could be a branch name on the base repository or\na form like `<username>:<branch>` which refers to the user's fork repository's branch.",
        ),
        'labels?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('The list of label IDs to assign to the pull request'),
        'milestone?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The milestone ID to assign to the pull request'),
        'reviewers?': type('string[]').describe('The list of reviewer usernames'),
        'team_reviewers?': type('string[]').describe('The list of team reviewer names'),
        'title?': type('string').describe('The title of the pull request'),
      }),
    )
    .output(PullRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsCommentsIdResolve: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsCommentsIdUnresolve: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsPinned: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(type(PullRequestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsBaseHead: t.procedure
    .input(type({ owner: 'string', repo: 'string', base: 'string', head: 'string' }))
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndex: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoPullsIndex: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'allow_maintainer_edit?': type('boolean').describe('Whether to allow maintainer edits'),
        'assignee?': type('string').describe('The new primary assignee username'),
        'assignees?': type('string[]').describe('The new list of assignee usernames'),
        'base?': type('string').describe('The new base branch for the pull request'),
        'body?': type('string').describe('The new description body for the pull request'),
        'content_version?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The current version of the pull request content to detect conflicts during editing',
          ),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Deadline is the updated due date for the pull request, use null or empty string to remove the deadline',
        ),
        'labels?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('The new list of label IDs for the pull request'),
        'milestone?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The new milestone ID for the pull request'),
        'state?': type('string').describe('The new state for the pull request'),
        'title?': type('string').describe('The new title for the pull request'),
        'unset_due_date?': type('boolean').describe('Whether to remove the current deadline'),
      }),
    )
    .output(PullRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexDiffType: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        diffType: "'diff' | 'patch'",
        'binary?': 'boolean',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexCommentsIdReplies: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'body?': 'string',
      }),
    )
    .output(PullReviewCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexCommits: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'verification?': 'boolean',
        'files?': 'boolean',
      }),
    )
    .output(type(CommitSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexFiles: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'skip-to?': 'string',
        'whitespace?': "'ignore-all' | 'ignore-change' | 'ignore-eol' | 'show-all'",
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ChangedFileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'delete_branch_after_merge?': 'boolean',
        do: "'merge' | 'rebase' | 'rebase-merge' | 'squash' | 'fast-forward-only' | 'manually-merged'",
        'force_merge?': 'boolean',
        'head_commit_id?': 'string',
        'merge_commit_id?': 'string',
        'merge_message_field?': 'string',
        'merge_title_field?': 'string',
        'merge_when_checks_succeed?': type('boolean').describe(
          'Merge once branch protection requirements like required status checks and approvals are met. Other checks are not awaited.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(MergeQueueEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'head_commit_id?': type('string').describe(
          'Only add the pull request if its head is still this commit',
        ),
        'jump?': type('boolean').describe(
          'Put the pull request at the front of the queue, even if already queued, requires repository admin',
        ),
      }),
    )
    .output(MergeQueueEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexRequestedReviewers: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'reviewers?': 'string[]',
        'team_reviewers?': 'string[]',
      }),
    )
    .output(type(PullReviewSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexRequestedReviewers: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'reviewers?': 'string[]',
        'team_reviewers?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexReviews: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(PullReviewSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviews: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'body?': 'string',
        'comments?': type(CreatePullReviewCommentSchema).array(),
        'commit_id?': 'string',
        'event?': ReviewStateTypeSchema,
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PullReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: 'string',
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'body?': 'string',
        'event?': ReviewStateTypeSchema,
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexReviewsIdComments: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(PullReviewCommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsIdDismissals: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'message?': 'string',
        'priors?': 'boolean',
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsIdUndismissals: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexUpdate: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        index: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'style?': "'merge' | 'rebase'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPushMirrors: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(PushMirrorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPushMirrors: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'interval?': type('string').describe('The sync interval for automatic updates'),
        'remote_address?': type('string').describe('The remote repository URL to push to'),
        'remote_password?': type('string').describe(
          'The password for authentication with the remote repository',
        ),
        'remote_username?': type('string').describe(
          'The username for authentication with the remote repository',
        ),
        'sync_on_commit?': type('boolean').describe('Whether to sync on every commit'),
      }),
    )
    .output(PushMirrorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPushMirrorsSync: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPushMirrorsName: t.procedure
    .input(type({ owner: 'string', repo: 'string', name: 'string' }))
    .output(PushMirrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPushMirrorsName: t.procedure
    .input(type({ owner: 'string', repo: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoRawFilepath: t.procedure
    .input(type({ owner: 'string', repo: 'string', filepath: 'string', 'ref?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleases: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'draft?': 'boolean',
        'pre-release?': 'boolean',
        'tag_filter?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ReleaseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoReleases: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'body?': type('string').describe('The release notes or description'),
        'draft?': type('boolean').describe('Whether to create the release as a draft'),
        'make_latest?': MakeLatestSchema.describe(
          '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
        ),
        'name?': type('string').describe('The display title of the release'),
        'prerelease?': type('boolean').describe('Whether to mark the release as a prerelease'),
        'tag_message?': type('string').describe('The message for the git tag'),
        tag_name: 'string',
        'target_commitish?': type('string').describe('The target commitish for the release'),
      }),
    )
    .output(ReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesLatest: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(ReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesTagsTag: t.procedure
    .input(type({ owner: 'string', repo: 'string', tag: 'string' }))
    .output(ReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesTagsTag: t.procedure
    .input(type({ owner: 'string', repo: 'string', tag: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoReleasesId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'body?': type('string').describe('The new release notes or description'),
        'draft?': type('boolean').describe('Whether to change the draft status'),
        'make_latest?': MakeLatestSchema.describe(
          '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
        ),
        'name?': type('string').describe('The new display title of the release'),
        'prerelease?': type('boolean').describe('Whether to change the prerelease status'),
        'tag_name?': type('string').describe('The new name of the git tag'),
        'target_commitish?': type('string').describe('The new target commitish for the release'),
      }),
    )
    .output(ReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesIdAssets: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(AttachmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoReleasesIdAssets: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': 'string',
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').describe('Name is the new filename for the attachment'),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReviewers: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSigningKeyGpg: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSigningKeyPub: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoStargazers: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoStatusesSha: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        sha: 'string',
        'sort?': "'oldest' | 'recentupdate' | 'leastupdate' | 'leastindex' | 'highestindex'",
        'state?': "'pending' | 'success' | 'error' | 'failure' | 'warning'",
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(CommitStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoStatusesSha: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        sha: 'string',
        'context?': type('string').describe(
          'Context is the unique context identifier for the status',
        ),
        'description?': type('string').describe(
          'Description provides a brief description of the status',
        ),
        'state?': CommitStatusStateSchema.describe(
          'State represents the status state to set (pending, running, success, error, failure, warning, skipped)',
        ),
        'target_url?': type('string.url').describe(
          'TargetURL is the URL to link to for more details',
        ),
      }),
    )
    .output(CommitStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSubscribers: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSubscription: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(WatchInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoSubscription: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(WatchInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoSubscription: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagProtections: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(type(TagProtectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTagProtections: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'name_pattern?': type('string').describe('The pattern to match tag names for protection'),
        'whitelist_teams?': type('string[]').describe(
          'List of team names allowed to create/delete protected tags',
        ),
        'whitelist_usernames?': type('string[]').describe(
          'List of usernames allowed to create/delete protected tags',
        ),
      }),
    )
    .output(TagProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagProtectionsId: t.procedure
    .input(type({ owner: 'string', repo: 'string', id: 'number.integer' }))
    .output(TagProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTagProtectionsId: t.procedure
    .input(type({ owner: 'string', repo: 'string', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoTagProtectionsId: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        id: 'number.integer',
        'name_pattern?': type('string').describe('The pattern to match tag names for protection'),
        'whitelist_teams?': type('string[]').describe(
          'List of team names allowed to create/delete protected tags',
        ),
        'whitelist_usernames?': type('string[]').describe(
          'List of usernames allowed to create/delete protected tags',
        ),
      }),
    )
    .output(TagProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTags: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(TagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTags: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'message?': type('string').describe('The message to associate with the tag'),
        tag_name: type('string').describe('The name of the tag to create'),
        'target?': type('string').describe('The target commit SHA or branch name for the tag'),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagsTag: t.procedure
    .input(type({ owner: 'string', repo: 'string', tag: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTagsTag: t.procedure
    .input(type({ owner: 'string', repo: 'string', tag: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTeams: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTeamsTeam: t.procedure
    .input(type({ owner: 'string', repo: 'string', team: 'string' }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTeamsTeam: t.procedure
    .input(type({ owner: 'string', repo: 'string', team: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTeamsTeam: t.procedure
    .input(type({ owner: 'string', repo: 'string', team: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTimes: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'user?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(TrackedTimeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTimesUser: t.procedure
    .input(type({ owner: 'string', repo: 'string', user: 'string' }))
    .output(type(TrackedTimeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTopics: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(TopicNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTopics: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'topics?': type('string[]').describe('list of topic names'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTopicsTopic: t.procedure
    .input(type({ owner: 'string', repo: 'string', topic: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTopicsTopic: t.procedure
    .input(type({ owner: 'string', repo: 'string', topic: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransfer: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        new_owner: 'string',
        'team_ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
          ),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransferAccept: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransferReject: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoWikiNew: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'content_base64?': type('string').describe('content must be base64 encoded'),
        'message?': type('string').describe('optional commit message summarizing the change'),
        'title?': type('string').describe('page title. leave empty to keep unchanged'),
      }),
    )
    .output(WikiPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiPagePageName: t.procedure
    .input(type({ owner: 'string', repo: 'string', pageName: 'string' }))
    .output(WikiPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoWikiPagePageName: t.procedure
    .input(type({ owner: 'string', repo: 'string', pageName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoWikiPagePageName: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        pageName: 'string',
        'content_base64?': type('string').describe('content must be base64 encoded'),
        'message?': type('string').describe('optional commit message summarizing the change'),
        'title?': type('string').describe('page title. leave empty to keep unchanged'),
      }),
    )
    .output(WikiPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiPages: t.procedure
    .input(
      type({
        owner: 'string',
        repo: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(WikiPageMetaDataSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiRevisionsPageName: t.procedure
    .input(type({ owner: 'string', repo: 'string', pageName: 'string', 'page?': 'number.integer' }))
    .output(WikiCommitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposTemplateOwnerTemplateRepoGenerate: t.procedure
    .input(
      type({
        template_owner: 'string',
        template_repo: 'string',
        'avatar?': type('boolean').describe('include avatar of the template repo'),
        'default_branch?': type('string').describe('Default branch of the new repository'),
        'description?': type('string').describe('Description of the repository to create'),
        'git_content?': type('boolean').describe(
          'include git content of default branch in template repo',
        ),
        'git_hooks?': type('boolean').describe('include git hooks in template repo'),
        'labels?': type('boolean').describe('include labels in template repo'),
        name: 'string',
        owner: type('string').describe(
          "the organization's name or individual user's name who will own the new repository",
        ),
        'private?': type('boolean').describe('Whether the repository is private'),
        'protected_branch?': type('boolean').describe(
          'include protected branches in template repo',
        ),
        'topics?': type('boolean').describe('include topics in template repo'),
        'webhooks?': type('boolean').describe('include webhooks in template repo'),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
