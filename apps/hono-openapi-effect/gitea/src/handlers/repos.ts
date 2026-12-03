import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddCollaboratorOptionSchema,
  AddTimeOptionSchema,
  AddToMergeQueueOptionSchema,
  ApplyDiffPatchFileOptionsSchema,
  ChangeFilesOptionsSchema,
  CreateActionWorkflowDispatchSchema,
  CreateBranchProtectionOptionSchema,
  CreateBranchRepoOptionSchema,
  CreateDeployKeyTokenOptionSchema,
  CreateFileOptionsSchema,
  CreateForkOptionSchema,
  CreateHookOptionSchema,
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
  GenerateRepoOptionSchema,
  GetFilesOptionsSchema,
  IssueAssigneesOptionSchema,
  IssueLabelsOptionSchema,
  IssueMetaSchema,
  LockIssueOptionSchema,
  MergePullRequestOptionSchema,
  MergeUpstreamRequestSchema,
  MigrateRepoOptionsSchema,
  MoveProjectColumnsOptionSchema,
  MoveProjectIssueOptionSchema,
  PullReviewRequestOptionsSchema,
  RenameBranchRepoOptionSchema,
  RepoTopicOptionsSchema,
  SubmitPullReviewOptionsSchema,
  TransferRepoOptionSchema,
  UpdateBranchProtectionPrioriesSchema,
  UpdateBranchRepoOptionSchema,
  UpdateFileOptionsSchema,
  UpdatePullReviewOptionsSchema,
  UpdateRepoAvatarOptionSchema,
  UpdateVariableOptionSchema,
  ActionVariableResponse,
  ActionWorkflowResponse,
  ActionWorkflowListResponse,
  ActivityFeedsListResponse,
  AnnotatedTagResponse,
  ArtifactResponse,
  ArtifactsListResponse,
  AttachmentResponse,
  AttachmentListResponse,
  BranchResponse,
  BranchListResponse,
  BranchProtectionResponse,
  BranchProtectionListResponse,
  ChangedFileListResponse,
  CodeSearchResultsResponse,
  CombinedStatusResponse,
  CommentResponse,
  CommentListResponse,
  CommitResponse,
  CommitListResponse,
  CommitStatusResponse,
  CommitStatusListResponse,
  CompareResponse,
  ContentsExtResponseResponse,
  ContentsListResponseResponse,
  ContentsResponseResponse,
  DeployKeyResponse,
  DeployKeyListResponse,
  FileDeleteResponseResponse,
  FileResponseResponse,
  FilesResponseResponse,
  GitBlobResponseResponse,
  GitHookResponse,
  GitHookListResponse,
  GitTreeResponseResponse,
  HookResponse,
  HookDeliveryResponse,
  HookDeliveryListResponse,
  HookListResponse,
  IssueResponse,
  IssueDeadlineResponse,
  IssueListResponse,
  IssueTemplatesResponse,
  LabelResponse,
  LabelListResponse,
  LanguageStatisticsResponse,
  LicensesListResponse,
  MergeQueueEntryResponse,
  MergeQueueEntryListResponse,
  MergeUpstreamResponseResponse,
  MilestoneResponse,
  MilestoneListResponse,
  NoteResponse,
  NotificationThreadListResponse,
  ProjectResponse,
  ProjectColumnResponse,
  ProjectColumnListResponse,
  ProjectListResponse,
  ProjectWorkflowResponse,
  ProjectWorkflowListResponse,
  PullRequestResponse,
  PullRequestListResponse,
  PullReviewResponse,
  PullReviewCommentResponse,
  PullReviewCommentListResponse,
  PullReviewListResponse,
  PushMirrorResponse,
  PushMirrorListResponse,
  ReactionResponse,
  ReactionListResponse,
  ReferenceListResponse,
  RegistrationTokenResponse,
  ReleaseResponse,
  ReleaseListResponse,
  RepoCollaboratorPermissionResponse,
  RepoIssueConfigResponse,
  RepoIssueConfigValidationResponse,
  RepoNewIssuePinsAllowedResponse,
  RepositoryResponse,
  RepositoryListResponse,
  RunDetailsResponse,
  RunnerResponse,
  RunnerListResponse,
  SearchResultsResponse,
  SecretListResponse,
  TagResponse,
  TagListResponse,
  TagProtectionResponse,
  TagProtectionListResponse,
  TasksListResponse,
  TeamResponse,
  TeamListResponse,
  TimelineListResponse,
  TopicNamesResponse,
  TrackedTimeResponse,
  TrackedTimeListResponse,
  UserListResponse,
  VariableListResponse,
  WatchInfoResponse,
  WikiCommitListResponse,
  WikiPageResponse,
  WikiPageListResponse,
  WorkflowJobResponse,
  WorkflowJobsListResponse,
  WorkflowRunResponse,
  WorkflowRunsListResponse,
  EmptyResponse,
  ErrorResponse,
  StringResponse,
} from '../components'

export const reposHandler = new Hono()
  .get(
    '/repos/issues/search',
    describeRoute({
      operationId: 'issueSearchIssues',
      responses: { '200': IssueListResponse, default: ErrorResponse },
      summary: 'Search for issues across the repositories that the user has access to',
      tags: ['issue'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.Literals(['open', 'closed', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('open')),
          ),
          labels: Schema.optionalKey(Schema.String),
          milestones: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['issues', 'pulls'])),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          assigned: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          created: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          mentioned: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          review_requested: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          reviewed: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          owner: Schema.optionalKey(Schema.String),
          created_by: Schema.optionalKey(Schema.String),
          team: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/migrate',
    describeRoute({
      operationId: 'repoMigrate',
      responses: { '201': RepositoryResponse, default: ErrorResponse },
      summary: 'Migrate a remote git repository',
      tags: ['repository'],
    }),
    validator('json', Schema.toStandardSchemaV1(MigrateRepoOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/search',
    describeRoute({
      operationId: 'repoSearch',
      responses: { '200': SearchResultsResponse, default: ErrorResponse },
      summary: 'Search for repositories',
      tags: ['repository'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          topic: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          includeDesc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          uid: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          priority_owner_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          team_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          starredBy: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          private: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          is_private: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          template: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          mode: Schema.optionalKey(Schema.String),
          exclusive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo',
    describeRoute({
      operationId: 'repoGet',
      responses: { '200': RepositoryResponse, default: ErrorResponse },
      summary: 'Get a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo',
    describeRoute({
      operationId: 'repoDelete',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo',
    describeRoute({
      operationId: 'repoEdit',
      responses: { '200': RepositoryResponse, default: ErrorResponse },
      summary: "Edit a repository's properties. Only fields that are set will be changed.",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(EditRepoOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts',
    describeRoute({
      operationId: 'getArtifacts',
      responses: { '200': ArtifactsListResponse, default: ErrorResponse },
      summary: 'Lists all artifacts for a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id',
    describeRoute({
      operationId: 'getArtifact',
      responses: { '200': ArtifactResponse, default: ErrorResponse },
      summary: 'Gets a specific artifact for a workflow run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, artifact_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id',
    describeRoute({
      operationId: 'deleteArtifact',
      responses: { '204': { description: 'No Content' }, default: ErrorResponse },
      summary: 'Deletes a specific artifact for a workflow run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, artifact_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id/zip',
    describeRoute({
      operationId: 'downloadArtifact',
      responses: {
        '302': { description: 'redirect to the blob download' },
        default: ErrorResponse,
      },
      summary: 'Downloads a specific artifact for a workflow run redirects to blob url',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, artifact_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs',
    describeRoute({
      operationId: 'listWorkflowJobs',
      responses: { '200': WorkflowJobsListResponse, default: ErrorResponse },
      summary: 'Lists all jobs for a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs/:job_id',
    describeRoute({
      operationId: 'getWorkflowJob',
      responses: { '200': WorkflowJobResponse, default: ErrorResponse },
      summary: 'Gets a specific workflow job for a workflow run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, job_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs/:job_id/logs',
    describeRoute({
      operationId: 'downloadActionsRunJobLogs',
      responses: { '200': { description: 'output blob content' }, default: ErrorResponse },
      summary: 'Downloads the job logs for a workflow run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          job_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runners',
    describeRoute({
      operationId: 'getRepoRunners',
      responses: { '200': RunnerListResponse, default: ErrorResponse },
      summary: 'Get repo-level runners',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runners/registration-token',
    describeRoute({
      operationId: 'repoCreateRunnerRegistrationToken',
      responses: { '200': RegistrationTokenResponse },
      summary: "Get a repository's actions runner registration token",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    describeRoute({
      operationId: 'getRepoRunner',
      responses: { '200': RunnerResponse, default: ErrorResponse },
      summary: 'Get a repo-level runner',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, runner_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    describeRoute({
      operationId: 'deleteRepoRunner',
      responses: { '204': { description: 'runner has been deleted' }, default: ErrorResponse },
      summary: 'Delete a repo-level runner',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, runner_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    describeRoute({
      operationId: 'updateRepoRunner',
      responses: { '200': RunnerResponse, default: ErrorResponse },
      summary: 'Update a repo-level runner',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, runner_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditActionRunnerOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs',
    describeRoute({
      operationId: 'getWorkflowRuns',
      responses: { '200': WorkflowRunsListResponse, default: ErrorResponse },
      summary: 'Lists all runs for a repository run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          actor: Schema.optionalKey(Schema.String),
          head_sha: Schema.optionalKey(Schema.String),
          exclude_pull_requests: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run',
    describeRoute({
      operationId: 'GetWorkflowRun',
      responses: { '200': WorkflowRunResponse, default: ErrorResponse },
      summary: 'Gets a specific workflow run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/runs/:run',
    describeRoute({
      operationId: 'deleteActionRun',
      responses: { '204': { description: 'No Content' }, default: ErrorResponse },
      summary: 'Delete a workflow run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/approve',
    describeRoute({
      operationId: 'approveWorkflowRun',
      responses: { '200': WorkflowRunResponse, default: ErrorResponse },
      summary: 'Approve a workflow run that requires approval',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/artifacts',
    describeRoute({
      operationId: 'getArtifactsOfRun',
      responses: { '200': ArtifactsListResponse, default: ErrorResponse },
      summary: 'Lists all artifacts for a repository run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt',
    describeRoute({
      operationId: 'getWorkflowRunAttempt',
      responses: { '200': WorkflowRunResponse, default: ErrorResponse },
      summary: 'Gets a specific workflow run attempt',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          attempt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt/jobs',
    describeRoute({
      operationId: 'listWorkflowRunAttemptJobs',
      responses: { '200': WorkflowJobsListResponse, default: ErrorResponse },
      summary: 'Lists all jobs for a workflow run attempt',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          attempt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/cancel',
    describeRoute({
      operationId: 'cancelWorkflowRun',
      responses: { '200': WorkflowRunResponse, default: ErrorResponse },
      summary: 'Cancel a workflow run and its jobs',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/force-cancel',
    describeRoute({
      description:
        'Cancels a workflow run without waiting for its runners to acknowledge the cancellation.\nThe jobs are marked cancelled at once and anything a runner reports for them afterwards is discarded.\nOnly use this endpoint when the workflow run does not respond to `POST /repos/{owner}/{repo}/actions/runs/{run}/cancel`.\n',
      operationId: 'forceCancelWorkflowRun',
      responses: { '200': WorkflowRunResponse, default: ErrorResponse },
      summary: 'Force-cancel a workflow run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/jobs',
    describeRoute({
      operationId: 'listWorkflowRunJobs',
      responses: { '200': WorkflowJobsListResponse, default: ErrorResponse },
      summary: 'Lists all jobs for a workflow run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/jobs/:job_id/rerun',
    describeRoute({
      operationId: 'rerunWorkflowJob',
      responses: { '201': WorkflowJobResponse, default: ErrorResponse },
      summary: 'Reruns a specific workflow job in a run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          job_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/logs',
    describeRoute({
      operationId: 'getWorkflowRunLogs',
      responses: { '200': { description: 'Logs archive' }, default: ErrorResponse },
      summary: 'Download workflow run logs as archive',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/rerun',
    describeRoute({
      operationId: 'rerunWorkflowRun',
      responses: { '201': WorkflowRunResponse, default: ErrorResponse },
      summary: 'Reruns an entire workflow run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/rerun-failed-jobs',
    describeRoute({
      operationId: 'rerunFailedWorkflowRun',
      responses: { '201': EmptyResponse, default: ErrorResponse },
      summary: 'Reruns all failed jobs in a workflow run',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/secrets',
    describeRoute({
      operationId: 'repoListActionsSecrets',
      responses: { '200': SecretListResponse, default: ErrorResponse },
      summary: "List a repo's actions secrets",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/secrets/:secretname',
    describeRoute({
      operationId: 'updateRepoSecret',
      responses: {
        '201': { description: 'response when creating a secret' },
        '204': { description: 'response when updating a secret' },
        default: ErrorResponse,
      },
      summary: 'Create or Update a secret value in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, secretname: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateOrUpdateSecretOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/secrets/:secretname',
    describeRoute({
      operationId: 'deleteRepoSecret',
      responses: {
        '204': { description: 'delete one secret of the repository' },
        default: ErrorResponse,
      },
      summary: 'Delete a secret in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, secretname: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/tasks',
    describeRoute({
      operationId: 'ListActionTasks',
      responses: { '200': TasksListResponse, default: ErrorResponse },
      summary: "List a repository's action tasks",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/variables',
    describeRoute({
      operationId: 'getRepoVariablesList',
      responses: { '200': VariableListResponse, default: ErrorResponse },
      summary: 'Get repo-level variables list',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/variables/:variablename',
    describeRoute({
      operationId: 'getRepoVariable',
      responses: { '200': ActionVariableResponse, default: ErrorResponse },
      summary: 'Get a repo-level variable',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, variablename: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/variables/:variablename',
    describeRoute({
      operationId: 'updateRepoVariable',
      responses: {
        '201': { description: 'response when updating a repo-level variable' },
        '204': { description: 'response when updating a repo-level variable' },
        default: ErrorResponse,
      },
      summary: 'Update a repo-level variable',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, variablename: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/variables/:variablename',
    describeRoute({
      operationId: 'createRepoVariable',
      responses: {
        '201': { description: 'response when creating a repo-level variable' },
        default: ErrorResponse,
      },
      summary: 'Create a repo-level variable',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, variablename: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/variables/:variablename',
    describeRoute({
      operationId: 'deleteRepoVariable',
      responses: {
        '200': ActionVariableResponse,
        '201': { description: 'response when deleting a variable' },
        '204': { description: 'response when deleting a variable' },
        default: ErrorResponse,
      },
      summary: 'Delete a repo-level variable',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, variablename: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows',
    describeRoute({
      operationId: 'ActionsListRepositoryWorkflows',
      responses: { '200': ActionWorkflowListResponse, default: ErrorResponse },
      summary: 'List repository workflows',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows/:workflow_id',
    describeRoute({
      operationId: 'ActionsGetWorkflow',
      responses: { '200': ActionWorkflowResponse, default: ErrorResponse },
      summary: 'Get a workflow',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/disable',
    describeRoute({
      operationId: 'ActionsDisableWorkflow',
      responses: { '204': { description: 'No Content' }, default: ErrorResponse },
      summary: 'Disable a workflow',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/dispatches',
    describeRoute({
      operationId: 'ActionsDispatchWorkflow',
      responses: {
        '200': RunDetailsResponse,
        '204': { description: 'No Content, if return_run_details is missing or false' },
        default: ErrorResponse,
      },
      summary: 'Create a workflow dispatch event',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          return_run_details: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          scoped_workflow_source_repo_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateActionWorkflowDispatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/enable',
    describeRoute({
      operationId: 'ActionsEnableWorkflow',
      responses: { '204': { description: 'No Content' }, default: ErrorResponse },
      summary: 'Enable a workflow',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/runs',
    describeRoute({
      operationId: 'ActionsListWorkflowRuns',
      responses: { '200': WorkflowRunsListResponse, default: ErrorResponse },
      summary: 'List runs for a workflow',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          actor: Schema.optionalKey(Schema.String),
          head_sha: Schema.optionalKey(Schema.String),
          exclude_pull_requests: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          scoped_workflow_source_repo_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/activities/feeds',
    describeRoute({
      operationId: 'repoListActivityFeeds',
      responses: { '200': ActivityFeedsListResponse, default: ErrorResponse },
      summary: "List a repository's activity feeds",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/archive/:archive',
    describeRoute({
      operationId: 'repoGetArchive',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'success',
        },
        default: ErrorResponse,
      },
      summary: 'Get an archive of a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, archive: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/assignees',
    describeRoute({
      operationId: 'repoGetAssignees',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: 'Return all users that have write access and can be assigned to issues',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/assignees/:assignee',
    describeRoute({
      operationId: 'repoCheckAssignee',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Check if a user can be assigned to issues in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, assignee: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/avatar',
    describeRoute({
      operationId: 'repoUpdateAvatar',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Update avatar',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateRepoAvatarOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/avatar',
    describeRoute({
      operationId: 'repoDeleteAvatar',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete avatar',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branch_protections',
    describeRoute({
      operationId: 'repoListBranchProtection',
      responses: { '200': BranchProtectionListResponse },
      summary: 'List branch protections for a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branch_protections',
    describeRoute({
      operationId: 'repoCreateBranchProtection',
      responses: { '201': BranchProtectionResponse, default: ErrorResponse },
      summary: 'Create a branch protections for a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateBranchProtectionOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branch_protections/priority',
    describeRoute({
      operationId: 'repoUpdateBranchProtectionPriories',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Update the priorities of branch protections for a repository.',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateBranchProtectionPrioriesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branch_protections/:name',
    describeRoute({
      operationId: 'repoGetBranchProtection',
      responses: { '200': BranchProtectionResponse, default: ErrorResponse },
      summary: 'Get a specific branch protection for the repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/branch_protections/:name',
    describeRoute({
      operationId: 'repoDeleteBranchProtection',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a specific branch protection for the repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/branch_protections/:name',
    describeRoute({
      operationId: 'repoEditBranchProtection',
      responses: { '200': BranchProtectionResponse, default: ErrorResponse },
      summary:
        'Edit a branch protections for a repository. Only fields that are set will be changed',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditBranchProtectionOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branches',
    describeRoute({
      operationId: 'repoListBranches',
      responses: { '200': BranchListResponse },
      summary: "List a repository's branches",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branches',
    describeRoute({
      operationId: 'repoCreateBranch',
      responses: { '201': BranchResponse, default: ErrorResponse },
      summary: 'Create a branch',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateBranchRepoOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branches/:branch',
    describeRoute({
      operationId: 'repoGetBranch',
      responses: { '200': BranchResponse, default: ErrorResponse },
      summary:
        'Retrieve a specific branch from a repository, including its effective branch protection',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/branches/:branch',
    describeRoute({
      operationId: 'repoUpdateBranch',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Update a branch reference to a new commit',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateBranchRepoOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/branches/:branch',
    describeRoute({
      operationId: 'repoDeleteBranch',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a specific branch from a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/branches/:branch',
    describeRoute({
      operationId: 'repoRenameBranch',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Rename a branch',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RenameBranchRepoOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/code/search',
    describeRoute({
      description:
        'The files of the ref are searched with git grep, which returns at most 50 files. The result window is limited to 1000 files (page * limit).',
      operationId: 'repoSearchCode',
      responses: { '200': CodeSearchResultsResponse, default: ErrorResponse },
      summary: 'Search the code of a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          ref: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators',
    describeRoute({
      operationId: 'repoListCollaborators',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: "List a repository's collaborators",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators/:collaborator',
    describeRoute({
      operationId: 'repoCheckCollaborator',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Check if a user is a collaborator of a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, collaborator: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/collaborators/:collaborator',
    describeRoute({
      operationId: 'repoAddCollaborator',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Add or Update a collaborator to a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, collaborator: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddCollaboratorOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/collaborators/:collaborator',
    describeRoute({
      operationId: 'repoDeleteCollaborator',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a collaborator from a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, collaborator: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators/:collaborator/permission',
    describeRoute({
      operationId: 'repoGetRepoPermissions',
      responses: { '200': RepoCollaboratorPermissionResponse, default: ErrorResponse },
      summary: 'Get repository permissions for a user',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, collaborator: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits',
    describeRoute({
      operationId: 'repoGetAllCommits',
      responses: { '200': CommitListResponse, default: ErrorResponse },
      summary: 'Get a list of all commits from a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sha: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          stat: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          verification: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          files: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          not: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:ref/status',
    describeRoute({
      operationId: 'repoGetCombinedStatusByRef',
      responses: { '200': CombinedStatusResponse, default: ErrorResponse },
      summary: "Get a commit's combined status, by branch/tag/commit reference",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, ref: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:ref/statuses',
    describeRoute({
      operationId: 'repoListStatusesByRef',
      responses: { '200': CommitStatusListResponse, default: ErrorResponse },
      summary: "Get a commit's statuses, by branch/tag/commit reference",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, ref: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(
            Schema.Literals([
              'oldest',
              'recentupdate',
              'leastupdate',
              'leastindex',
              'highestindex',
            ]),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['pending', 'success', 'error', 'failure', 'warning']),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:sha/pull',
    describeRoute({
      operationId: 'repoGetCommitPullRequest',
      responses: { '200': PullRequestResponse, default: ErrorResponse },
      summary: 'Get the merged pull request of the commit',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/compare/:basehead',
    describeRoute({
      description:
        'By default returns JSON commit comparison information. The raw diff or patch can be\nrequested with the `output` query parameter set to `diff` or `patch` respectively.\n',
      operationId: 'repoCompareDiff',
      responses: { '200': CompareResponse, default: ErrorResponse },
      summary: 'Get commit comparison information',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, basehead: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output: Schema.optionalKey(Schema.Literals(['diff', 'patch'])),
          verification: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          files: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents',
    describeRoute({
      description:
        'This API follows GitHub\'s design, and it is not easy to use. Recommend users to use our "contents-ext" API instead.',
      operationId: 'repoGetContentsList',
      responses: { '200': ContentsListResponseResponse, default: ErrorResponse },
      summary: 'Gets the metadata of all the entries of the root dir.',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/contents',
    describeRoute({
      operationId: 'repoChangeFiles',
      responses: { '201': FilesResponseResponse, default: ErrorResponse },
      summary: 'Modify multiple files in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeFilesOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents-ext/:filepath',
    describeRoute({
      description:
        'It guarantees that only one of the response fields is set if the request succeeds. Users can pass "includes=file_content" or "includes=lfs_metadata" to retrieve more fields. "includes=file_content" only works for single file, if you need to retrieve file contents in batch, use "file-contents" API after listing the directory.',
      operationId: 'repoGetContentsExt',
      responses: { '200': ContentsExtResponseResponse, default: ErrorResponse },
      summary:
        'The extended "contents" API, to get file metadata and/or content, or list a directory.',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ref: Schema.optionalKey(Schema.String),
          includes: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents/:filepath',
    describeRoute({
      description:
        'This API follows GitHub\'s design, and it is not easy to use. Recommend users to use the "contents-ext" API instead.',
      operationId: 'repoGetContents',
      responses: { '200': ContentsResponseResponse, default: ErrorResponse },
      summary:
        'Gets the metadata and contents (if a file) of an entry in a repository, or a list of entries if a dir.',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/contents/:filepath',
    describeRoute({
      operationId: 'repoUpdateFile',
      responses: {
        '200': FileResponseResponse,
        '201': FileResponseResponse,
        default: ErrorResponse,
      },
      summary: 'Update a file in a repository if SHA is set, or create the file if SHA is not set',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateFileOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/contents/:filepath',
    describeRoute({
      operationId: 'repoCreateFile',
      responses: { '201': FileResponseResponse, default: ErrorResponse },
      summary: 'Create a file in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateFileOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/contents/:filepath',
    describeRoute({
      operationId: 'repoDeleteFile',
      responses: { '200': FileDeleteResponseResponse, default: ErrorResponse },
      summary: 'Delete a file in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteFileOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/diffpatch',
    describeRoute({
      operationId: 'repoApplyDiffPatch',
      responses: { '200': FileResponseResponse, default: ErrorResponse },
      summary: 'Apply diff patch to repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplyDiffPatchFileOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/editorconfig/:filepath',
    describeRoute({
      operationId: 'repoGetEditorConfig',
      responses: { '200': { description: 'success' }, default: ErrorResponse },
      summary: 'Get the EditorConfig definitions of a file in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/file-contents',
    describeRoute({
      description:
        'See the POST method. This GET method supports using JSON encoded request body in query parameter.',
      operationId: 'repoGetFileContents',
      responses: { '200': ContentsListResponseResponse, default: ErrorResponse },
      summary: 'Get the metadata and contents of requested files',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ref: Schema.optionalKey(Schema.String), body: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/file-contents',
    describeRoute({
      description:
        'Uses automatic pagination based on default page size and max response size and returns the maximum allowed number of files. Files which could not be retrieved are null. Files which are too large are being returned with `encoding == null`, `content == null` and `size > 0`, they can be requested separately by using the `download_url`.',
      operationId: 'repoGetFileContentsPost',
      responses: { '200': ContentsListResponseResponse, default: ErrorResponse },
      summary: 'Get the metadata and contents of requested files',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(GetFilesOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/forks',
    describeRoute({
      operationId: 'listForks',
      responses: { '200': RepositoryListResponse, default: ErrorResponse },
      summary: "List a repository's forks",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/forks',
    describeRoute({
      operationId: 'createFork',
      responses: { '202': RepositoryResponse, default: ErrorResponse },
      summary: 'Fork a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateForkOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/blobs/:sha',
    describeRoute({
      operationId: 'GetBlob',
      responses: { '200': GitBlobResponseResponse, default: ErrorResponse },
      summary: 'Gets the blob of a repository.',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/commits/:sha',
    describeRoute({
      operationId: 'repoGetSingleCommit',
      responses: { '200': CommitResponse, default: ErrorResponse },
      summary:
        'Get a single commit from a repository, it has a GitHub-compatible alias "/repos/{owner}/{repo}/commits/{ref}"',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stat: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          verification: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          files: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/commits/:sha.:diffType',
    describeRoute({
      operationId: 'repoDownloadCommitDiffOrPatch',
      responses: { '200': StringResponse, default: ErrorResponse },
      summary: "Get a commit's diff or patch",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          sha: Schema.String,
          diffType: Schema.Literals(['diff', 'patch']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/notes/:sha',
    describeRoute({
      operationId: 'repoGetNote',
      responses: { '200': NoteResponse, default: ErrorResponse },
      summary: 'Get a note corresponding to a single commit from a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verification: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          files: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/refs',
    describeRoute({
      operationId: 'repoListAllGitRefs',
      responses: { '200': ReferenceListResponse, default: ErrorResponse },
      summary: "Get specified ref or filtered repository's refs",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/refs/:ref',
    describeRoute({
      operationId: 'repoListGitRefs',
      responses: { '200': ReferenceListResponse, default: ErrorResponse },
      summary: "Get specified ref or filtered repository's refs",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, ref: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/tags/:sha',
    describeRoute({
      operationId: 'GetAnnotatedTag',
      responses: { '200': AnnotatedTagResponse, default: ErrorResponse },
      summary: 'Gets the tag object of an annotated tag (not lightweight tags)',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/trees/:sha',
    describeRoute({
      operationId: 'GetTree',
      responses: { '200': GitTreeResponseResponse, default: ErrorResponse },
      summary: 'Gets the tree of a repository.',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recursive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks',
    describeRoute({
      operationId: 'repoListHooks',
      responses: { '200': HookListResponse, default: ErrorResponse },
      summary: 'List the hooks in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/hooks',
    describeRoute({
      operationId: 'repoCreateHook',
      responses: { '201': HookResponse, default: ErrorResponse },
      summary: 'Create a hook',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateHookOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/git',
    describeRoute({
      operationId: 'repoListGitHooks',
      responses: { '200': GitHookListResponse, default: ErrorResponse },
      summary: 'List the Git hooks in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/git/:id',
    describeRoute({
      operationId: 'repoGetGitHook',
      responses: { '200': GitHookResponse, default: ErrorResponse },
      summary: 'Get a Git hook',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/hooks/git/:id',
    describeRoute({
      operationId: 'repoDeleteGitHook',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a Git hook in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/hooks/git/:id',
    describeRoute({
      operationId: 'repoEditGitHook',
      responses: { '200': GitHookResponse, default: ErrorResponse },
      summary: 'Edit a Git hook in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditGitHookOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id',
    describeRoute({
      operationId: 'repoGetHook',
      responses: { '200': HookResponse, default: ErrorResponse },
      summary: 'Get a hook',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/hooks/:id',
    describeRoute({
      operationId: 'repoDeleteHook',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a hook in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/hooks/:id',
    describeRoute({
      operationId: 'repoEditHook',
      responses: { '200': HookResponse, default: ErrorResponse },
      summary: 'Edit a hook in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditHookOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id/deliveries',
    describeRoute({
      operationId: 'repoListHookDeliveries',
      responses: { '200': HookDeliveryListResponse, default: ErrorResponse },
      summary: 'List the deliveries of a hook in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id/deliveries/:uuid',
    describeRoute({
      operationId: 'repoGetHookDelivery',
      responses: { '200': HookDeliveryResponse, default: ErrorResponse },
      summary: 'Get a delivery of a hook in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/hooks/:id/tests',
    describeRoute({
      operationId: 'repoTestHook',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Test a push webhook',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_config',
    describeRoute({
      operationId: 'repoGetIssueConfig',
      responses: { '200': RepoIssueConfigResponse, default: ErrorResponse },
      summary: 'Returns the issue config for a repo',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_config/validate',
    describeRoute({
      operationId: 'repoValidateIssueConfig',
      responses: { '200': RepoIssueConfigValidationResponse, default: ErrorResponse },
      summary: 'Returns the validation information for a issue config',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_templates',
    describeRoute({
      operationId: 'repoGetIssueTemplates',
      responses: { '200': IssueTemplatesResponse, default: ErrorResponse },
      summary: 'Get available issue templates for a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues',
    describeRoute({
      operationId: 'issueListIssues',
      responses: { '200': IssueListResponse, default: ErrorResponse },
      summary: "List a repository's issues",
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Literals(['closed', 'open', 'all'])),
          labels: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['issues', 'pulls'])),
          milestones: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_by: Schema.optionalKey(Schema.String),
          assigned_by: Schema.optionalKey(Schema.String),
          mentioned_by: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues',
    describeRoute({
      operationId: 'issueCreateIssue',
      responses: { '201': IssueResponse, default: ErrorResponse },
      summary:
        'Create an issue. If using deadline only the date will be taken into account, and time of day ignored.',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateIssueOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments',
    describeRoute({
      operationId: 'issueGetRepoComments',
      responses: { '200': CommentListResponse, default: ErrorResponse },
      summary: 'List all comments in a repository',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id',
    describeRoute({
      operationId: 'issueGetComment',
      responses: { '200': CommentResponse, '204': EmptyResponse, default: ErrorResponse },
      summary: 'Get a comment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id',
    describeRoute({
      operationId: 'issueDeleteComment',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a comment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/comments/:id',
    describeRoute({
      operationId: 'issueEditComment',
      responses: { '200': CommentResponse, '204': EmptyResponse, default: ErrorResponse },
      summary: 'Edit a comment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditIssueCommentOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/assets',
    describeRoute({
      operationId: 'issueListIssueCommentAttachments',
      responses: { '200': AttachmentListResponse, default: ErrorResponse },
      summary: "List comment's attachments",
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/comments/:id/assets',
    describeRoute({
      operationId: 'issueCreateIssueCommentAttachment',
      responses: { '201': AttachmentResponse, default: ErrorResponse },
      summary: 'Create a comment attachment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment: Schema.instanceOf(File).annotate({ description: 'attachment to upload' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    describeRoute({
      operationId: 'issueGetIssueCommentAttachment',
      responses: { '200': AttachmentResponse, default: ErrorResponse },
      summary: 'Get a comment attachment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    describeRoute({
      operationId: 'issueDeleteIssueCommentAttachment',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a comment attachment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    describeRoute({
      operationId: 'issueEditIssueCommentAttachment',
      responses: { '201': AttachmentResponse, default: ErrorResponse },
      summary: 'Edit a comment attachment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditAttachmentOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    describeRoute({
      operationId: 'issueGetCommentReactions',
      responses: { '200': ReactionListResponse, default: ErrorResponse },
      summary: 'Get a list of reactions from a comment of an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    describeRoute({
      operationId: 'issuePostCommentReaction',
      responses: { '200': ReactionResponse, '201': ReactionResponse, default: ErrorResponse },
      summary: 'Add a reaction to a comment of an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditReactionOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    describeRoute({
      operationId: 'issueDeleteCommentReaction',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove a reaction from a comment of an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditReactionOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/pinned',
    describeRoute({
      operationId: 'repoListPinnedIssues',
      responses: { '200': IssueListResponse, default: ErrorResponse },
      summary: "List a repo's pinned issues",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index',
    describeRoute({
      operationId: 'issueGetIssue',
      responses: { '200': IssueResponse, default: ErrorResponse },
      summary: 'Get an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index',
    describeRoute({
      operationId: 'issueDelete',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index',
    describeRoute({
      description:
        "Pass `content_version` to enable optimistic locking on body edits.\nIf the version doesn't match the current value, the request fails with 409 Conflict.\n",
      operationId: 'issueEditIssue',
      responses: { '201': IssueResponse, default: ErrorResponse },
      summary:
        'Edit an issue. If using deadline only the date will be taken into account, and time of day ignored.',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditIssueOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assets',
    describeRoute({
      operationId: 'issueListIssueAttachments',
      responses: { '200': AttachmentListResponse, default: ErrorResponse },
      summary: "List issue's attachments",
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/assets',
    describeRoute({
      operationId: 'issueCreateIssueAttachment',
      responses: { '201': AttachmentResponse, default: ErrorResponse },
      summary: 'Create an issue attachment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment: Schema.instanceOf(File).annotate({ description: 'attachment to upload' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    describeRoute({
      operationId: 'issueGetIssueAttachment',
      responses: { '200': AttachmentResponse, default: ErrorResponse },
      summary: 'Get an issue attachment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    describeRoute({
      operationId: 'issueDeleteIssueAttachment',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete an issue attachment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    describeRoute({
      operationId: 'issueEditIssueAttachment',
      responses: { '201': AttachmentResponse, default: ErrorResponse },
      summary: 'Edit an issue attachment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditAttachmentOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/assignees',
    describeRoute({
      operationId: 'issueAddAssignees',
      responses: { '201': IssueResponse, default: ErrorResponse },
      summary: 'Add assignees to an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IssueAssigneesOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/assignees',
    describeRoute({
      operationId: 'issueRemoveAssignees',
      responses: { '200': IssueResponse, default: ErrorResponse },
      summary: 'Remove assignees from an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IssueAssigneesOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assignees/:assignee',
    describeRoute({
      operationId: 'issueCheckAssignee',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Check if a user can be assigned to an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          assignee: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/blocks',
    describeRoute({
      operationId: 'issueListBlocks',
      responses: { '200': IssueListResponse, default: ErrorResponse },
      summary: 'List issues that are blocked by this issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/blocks',
    describeRoute({
      operationId: 'issueCreateIssueBlocking',
      responses: { '201': IssueResponse, default: ErrorResponse },
      summary: 'Block the issue given in the body by the issue in path',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IssueMetaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/blocks',
    describeRoute({
      operationId: 'issueRemoveIssueBlocking',
      responses: { '200': IssueResponse, default: ErrorResponse },
      summary: 'Unblock the issue given in the body by the issue in path',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IssueMetaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/comments',
    describeRoute({
      operationId: 'issueGetComments',
      responses: { '200': CommentListResponse, default: ErrorResponse },
      summary: 'List all comments on an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/comments',
    describeRoute({
      operationId: 'issueCreateComment',
      responses: { '201': CommentResponse, default: ErrorResponse },
      summary: 'Add a comment to an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateIssueCommentOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/comments/:id',
    describeRoute({
      deprecated: true,
      operationId: 'issueDeleteCommentDeprecated',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a comment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/comments/:id',
    describeRoute({
      deprecated: true,
      operationId: 'issueEditCommentDeprecated',
      responses: { '200': CommentResponse, '204': EmptyResponse, default: ErrorResponse },
      summary: 'Edit a comment',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditIssueCommentOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/deadline',
    describeRoute({
      operationId: 'issueEditIssueDeadline',
      responses: { '201': IssueDeadlineResponse, default: ErrorResponse },
      summary:
        'Set an issue deadline. If set to null, the deadline is deleted. If using deadline only the date will be taken into account, and time of day ignored.',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditDeadlineOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/dependencies',
    describeRoute({
      operationId: 'issueListIssueDependencies',
      responses: { '200': IssueListResponse, default: ErrorResponse },
      summary: "List an issue's dependencies, i.e all issues that block this issue.",
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/dependencies',
    describeRoute({
      operationId: 'issueCreateIssueDependencies',
      responses: { '201': IssueResponse, default: ErrorResponse },
      summary: 'Make the issue in the url depend on the issue in the form.',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IssueMetaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/dependencies',
    describeRoute({
      operationId: 'issueRemoveIssueDependencies',
      responses: { '200': IssueResponse, default: ErrorResponse },
      summary: 'Remove an issue dependency',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IssueMetaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/labels',
    describeRoute({
      operationId: 'issueGetLabels',
      responses: { '200': LabelListResponse, default: ErrorResponse },
      summary: "Get an issue's labels",
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/labels',
    describeRoute({
      operationId: 'issueReplaceLabels',
      responses: { '200': LabelListResponse, default: ErrorResponse },
      summary: "Replace an issue's labels",
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IssueLabelsOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/labels',
    describeRoute({
      operationId: 'issueAddLabel',
      responses: { '200': LabelListResponse, default: ErrorResponse },
      summary: 'Add a label to an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IssueLabelsOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/labels',
    describeRoute({
      operationId: 'issueClearLabels',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove all labels from an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/labels/:id',
    describeRoute({
      operationId: 'issueRemoveLabel',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove a label from an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/lock',
    describeRoute({
      operationId: 'issueLockIssue',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Lock an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LockIssueOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/lock',
    describeRoute({
      operationId: 'issueUnlockIssue',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Unlock an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/pin',
    describeRoute({
      operationId: 'pinIssue',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Pin an Issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/pin',
    describeRoute({
      operationId: 'unpinIssue',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Unpin an Issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/pin/:position',
    describeRoute({
      operationId: 'moveIssuePin',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Moves the Pin to the given Position',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          position: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/reactions',
    describeRoute({
      operationId: 'issueGetIssueReactions',
      responses: { '200': ReactionListResponse, default: ErrorResponse },
      summary: 'Get a list reactions of an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/reactions',
    describeRoute({
      operationId: 'issuePostIssueReaction',
      responses: { '200': ReactionResponse, '201': ReactionResponse, default: ErrorResponse },
      summary: 'Add a reaction to an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditReactionOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/reactions',
    describeRoute({
      operationId: 'issueDeleteIssueReaction',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove a reaction from an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditReactionOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/stopwatch/delete',
    describeRoute({
      operationId: 'issueDeleteStopWatch',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Delete an issue's existing stopwatch.",
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/stopwatch/start',
    describeRoute({
      operationId: 'issueStartStopWatch',
      responses: { '201': EmptyResponse, default: ErrorResponse },
      summary: 'Start stopwatch on an issue.',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/stopwatch/stop',
    describeRoute({
      operationId: 'issueStopStopWatch',
      responses: { '201': EmptyResponse, default: ErrorResponse },
      summary: "Stop an issue's existing stopwatch.",
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/subscriptions',
    describeRoute({
      operationId: 'issueSubscriptions',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: 'Get users who subscribed on an issue.',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/subscriptions/check',
    describeRoute({
      operationId: 'issueCheckSubscription',
      responses: { '200': WatchInfoResponse, default: ErrorResponse },
      summary: 'Check if user is subscribed to an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/subscriptions/:user',
    describeRoute({
      operationId: 'issueAddSubscription',
      responses: {
        '200': { description: 'Already subscribed' },
        '201': { description: 'Successfully Subscribed' },
        '304': { description: 'User can only subscribe itself if he is no admin' },
        default: ErrorResponse,
      },
      summary: 'Subscribe user to issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/subscriptions/:user',
    describeRoute({
      operationId: 'issueDeleteSubscription',
      responses: {
        '200': { description: 'Already unsubscribed' },
        '201': { description: 'Successfully Unsubscribed' },
        '304': { description: 'User can only subscribe itself if he is no admin' },
        default: ErrorResponse,
      },
      summary: 'Unsubscribe user from issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          user: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/timeline',
    describeRoute({
      operationId: 'issueGetCommentsAndTimeline',
      responses: { '200': TimelineListResponse, default: ErrorResponse },
      summary: 'List all comments and events on an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/times',
    describeRoute({
      operationId: 'issueTrackedTimes',
      responses: { '200': TrackedTimeListResponse, default: ErrorResponse },
      summary: "List an issue's tracked times",
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/times',
    describeRoute({
      operationId: 'issueAddTime',
      responses: { '200': TrackedTimeResponse, default: ErrorResponse },
      summary: 'Add tracked time to a issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddTimeOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/times',
    describeRoute({
      operationId: 'issueResetTime',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Reset a tracked time of an issue',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/times/:id',
    describeRoute({
      operationId: 'issueDeleteTime',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete specific tracked time',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/keys',
    describeRoute({
      operationId: 'repoListKeys',
      responses: { '200': DeployKeyListResponse, default: ErrorResponse },
      summary: "List a repository's keys",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          fingerprint: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/keys',
    describeRoute({
      operationId: 'repoCreateKey',
      responses: { '201': DeployKeyResponse, default: ErrorResponse },
      summary: 'Add a key to a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateKeyOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/keys/tokens',
    describeRoute({
      operationId: 'repoCreateDeployToken',
      responses: { '201': DeployKeyResponse, default: ErrorResponse },
      summary: 'Add a deploy token to a repository, it authenticates git over HTTPS',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateDeployKeyTokenOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/keys/:id',
    describeRoute({
      operationId: 'repoGetKey',
      responses: { '200': DeployKeyResponse, default: ErrorResponse },
      summary: "Get a repository's key by id",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/keys/:id',
    describeRoute({
      operationId: 'repoDeleteKey',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a key from a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/labels',
    describeRoute({
      operationId: 'issueListLabels',
      responses: { '200': LabelListResponse, default: ErrorResponse },
      summary: "Get all of a repository's labels",
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/labels',
    describeRoute({
      operationId: 'issueCreateLabel',
      responses: { '201': LabelResponse, default: ErrorResponse },
      summary: 'Create a label',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateLabelOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/labels/:id',
    describeRoute({
      operationId: 'issueGetLabel',
      responses: { '200': LabelResponse, default: ErrorResponse },
      summary: 'Get a single label',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/labels/:id',
    describeRoute({
      operationId: 'issueDeleteLabel',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a label',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/labels/:id',
    describeRoute({
      operationId: 'issueEditLabel',
      responses: { '200': LabelResponse, default: ErrorResponse },
      summary: 'Update a label',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditLabelOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/languages',
    describeRoute({
      operationId: 'repoGetLanguages',
      responses: { '200': LanguageStatisticsResponse, default: ErrorResponse },
      summary: 'Get languages and number of bytes of code written',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/licenses',
    describeRoute({
      operationId: 'repoGetLicenses',
      responses: { '200': LicensesListResponse, default: ErrorResponse },
      summary: 'Get repo licenses',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/media/:filepath',
    describeRoute({
      operationId: 'repoGetRawFileOrLFS',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Returns raw file content.',
        },
        default: ErrorResponse,
      },
      summary: "Get a file or it's LFS object from a repository",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/merge-queue/:branch',
    describeRoute({
      operationId: 'repoListMergeQueue',
      responses: { '200': MergeQueueEntryListResponse, default: ErrorResponse },
      summary: 'List the merge queue of a branch in merge order',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/merge-queue/:branch',
    describeRoute({
      operationId: 'repoClearMergeQueue',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove all pull requests from the merge queue of a branch',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/merge-upstream',
    describeRoute({
      operationId: 'repoMergeUpstream',
      responses: { '200': MergeUpstreamResponseResponse, default: ErrorResponse },
      summary: 'Merge a branch from upstream',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MergeUpstreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/milestones',
    describeRoute({
      operationId: 'issueGetMilestonesList',
      responses: { '200': MilestoneListResponse, default: ErrorResponse },
      summary: "Get all of a repository's opened milestones",
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/milestones',
    describeRoute({
      operationId: 'issueCreateMilestone',
      responses: { '201': MilestoneResponse, default: ErrorResponse },
      summary: 'Create a milestone',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateMilestoneOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/milestones/:id',
    describeRoute({
      operationId: 'issueGetMilestone',
      responses: { '200': MilestoneResponse, default: ErrorResponse },
      summary: 'Get a milestone',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/milestones/:id',
    describeRoute({
      operationId: 'issueDeleteMilestone',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a milestone',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/milestones/:id',
    describeRoute({
      operationId: 'issueEditMilestone',
      responses: { '200': MilestoneResponse, default: ErrorResponse },
      summary: 'Update a milestone',
      tags: ['issue'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditMilestoneOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/mirror-sync',
    describeRoute({
      operationId: 'repoMirrorSync',
      responses: { '200': EmptyResponse, default: ErrorResponse },
      summary: 'Sync a mirrored repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/new_pin_allowed',
    describeRoute({
      operationId: 'repoNewPinAllowed',
      responses: { '200': RepoNewIssuePinsAllowedResponse, default: ErrorResponse },
      summary: 'Returns if new Issue Pins are allowed',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/notifications',
    describeRoute({
      operationId: 'notifyGetRepoList',
      responses: { '200': NotificationThreadListResponse },
      summary: "List users's notification threads on a specific repo",
      tags: ['notification'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'status-types': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'subject-type': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['issue', 'pull', 'commit', 'repository'])),
              ),
            ),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/notifications',
    describeRoute({
      operationId: 'notifyReadRepoList',
      responses: { '205': NotificationThreadListResponse },
      summary: 'Mark notification threads as read, pinned or unread on a specific repo',
      tags: ['notification'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.String),
          'status-types': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'to-status': Schema.optionalKey(Schema.String),
          last_read_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects',
    describeRoute({
      operationId: 'repoListProjects',
      responses: { '200': ProjectListResponse, default: ErrorResponse },
      summary: "List a repository's projects",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.Literals(['open', 'closed', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('open')),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects',
    describeRoute({
      operationId: 'repoCreateProject',
      responses: { '201': ProjectResponse, default: ErrorResponse },
      summary: 'Create a project owned by a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateProjectOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id',
    describeRoute({
      operationId: 'repoGetProject',
      responses: { '200': ProjectResponse, default: ErrorResponse },
      summary: 'Get a project',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id',
    describeRoute({
      operationId: 'repoDeleteProject',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a project',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id',
    describeRoute({
      operationId: 'repoEditProject',
      responses: { '200': ProjectResponse, default: ErrorResponse },
      summary: 'Edit a project',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditProjectOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns',
    describeRoute({
      operationId: 'repoListProjectColumns',
      responses: { '200': ProjectColumnListResponse, default: ErrorResponse },
      summary: "List a project's columns",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns',
    describeRoute({
      operationId: 'repoCreateProjectColumn',
      responses: { '201': ProjectColumnResponse, default: ErrorResponse },
      summary: 'Create a column in a project',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateProjectColumnOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/move',
    describeRoute({
      description:
        'Reorders every column of the project at once. The body lists all column IDs in their new order.',
      operationId: 'repoMoveProjectColumns',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Reorder a project's columns",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MoveProjectColumnsOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    describeRoute({
      operationId: 'repoGetProjectColumn',
      responses: { '200': ProjectColumnResponse, default: ErrorResponse },
      summary: 'Get a project column',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    describeRoute({
      description:
        'The default column cannot be deleted while it is still the column new issues land in.',
      operationId: 'repoDeleteProjectColumn',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a project column',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    describeRoute({
      operationId: 'repoEditProjectColumn',
      responses: { '200': ProjectColumnResponse, default: ErrorResponse },
      summary: 'Edit a project column',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditProjectColumnOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/default',
    describeRoute({
      description: 'The default column is where newly assigned issues land.',
      operationId: 'repoSetDefaultProjectColumn',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Set a project's default column",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues',
    describeRoute({
      operationId: 'repoListProjectColumnIssues',
      responses: { '200': IssueListResponse, default: ErrorResponse },
      summary: 'List the issues in a project column',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues/:issue_id',
    describeRoute({
      description:
        'Assigns the issue to the project if it is not a member yet, then places it in the column.',
      operationId: 'repoAddIssueToProjectColumn',
      responses: { '201': EmptyResponse, default: ErrorResponse },
      summary: 'Add an issue to a project column',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issue_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues/:issue_id',
    describeRoute({
      operationId: 'repoRemoveIssueFromProjectColumn',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove an issue from a project column',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          column_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issue_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/issues/:issue_id/move',
    describeRoute({
      operationId: 'repoMoveProjectIssue',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Move an issue between a project's columns",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issue_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MoveProjectIssueOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/workflows',
    describeRoute({
      operationId: 'repoListProjectWorkflows',
      responses: { '200': ProjectWorkflowListResponse, default: ErrorResponse },
      summary: "List a project's workflows",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/workflows',
    describeRoute({
      operationId: 'repoCreateProjectWorkflow',
      responses: { '201': ProjectWorkflowResponse, default: ErrorResponse },
      summary: 'Create a project workflow',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateProjectWorkflowOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    describeRoute({
      operationId: 'repoGetProjectWorkflow',
      responses: { '200': ProjectWorkflowResponse, default: ErrorResponse },
      summary: 'Get a project workflow',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workflow_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    describeRoute({
      operationId: 'repoDeleteProjectWorkflow',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a project workflow',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workflow_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    describeRoute({
      operationId: 'repoEditProjectWorkflow',
      responses: { '200': ProjectWorkflowResponse, default: ErrorResponse },
      summary: 'Edit a project workflow',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workflow_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditProjectWorkflowOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls',
    describeRoute({
      operationId: 'repoListPullRequests',
      responses: { '200': PullRequestListResponse, default: ErrorResponse },
      summary: "List a repo's pull requests",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base_branch: Schema.optionalKey(Schema.String),
          state: Schema.Literals(['open', 'closed', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('open')),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'oldest',
              'recentupdate',
              'recentclose',
              'leastupdate',
              'mostcomment',
              'leastcomment',
              'priority',
            ]),
          ),
          milestone: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          labels: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ),
          ),
          poster: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls',
    describeRoute({
      operationId: 'repoCreatePullRequest',
      responses: { '201': PullRequestResponse, default: ErrorResponse },
      summary: 'Create a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreatePullRequestOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/comments/:id/resolve',
    describeRoute({
      operationId: 'repoResolvePullReviewComment',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Resolve a pull request review comment',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/comments/:id/unresolve',
    describeRoute({
      operationId: 'repoUnresolvePullReviewComment',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Unresolve a pull request review comment',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/pinned',
    describeRoute({
      operationId: 'repoListPinnedPullRequests',
      responses: { '200': PullRequestListResponse, default: ErrorResponse },
      summary: "List a repo's pinned pull requests",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:base/:head',
    describeRoute({
      operationId: 'repoGetPullRequestByBaseHead',
      responses: { '200': PullRequestResponse, default: ErrorResponse },
      summary: 'Get a pull request by base and head',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          base: Schema.String,
          head: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index',
    describeRoute({
      operationId: 'repoGetPullRequest',
      responses: { '200': PullRequestResponse, default: ErrorResponse },
      summary: 'Get a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/pulls/:index',
    describeRoute({
      operationId: 'repoEditPullRequest',
      responses: { '201': PullRequestResponse, default: ErrorResponse },
      summary:
        'Update a pull request. If using deadline only the date will be taken into account, and time of day ignored.',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditPullRequestOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index.:diffType',
    describeRoute({
      operationId: 'repoDownloadPullDiffOrPatch',
      responses: { '200': StringResponse, default: ErrorResponse },
      summary: 'Get a pull request diff or patch',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          diffType: Schema.Literals(['diff', 'patch']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          binary: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/comments/:id/replies',
    describeRoute({
      operationId: 'repoCreatePullReviewCommentReply',
      responses: { '201': PullReviewCommentResponse, default: ErrorResponse },
      summary: 'Reply to a pull request review comment',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreatePullReviewCommentReplyOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/commits',
    describeRoute({
      operationId: 'repoGetPullRequestCommits',
      responses: { '200': CommitListResponse, default: ErrorResponse },
      summary: 'Get commits for a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          verification: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          files: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/files',
    describeRoute({
      operationId: 'repoGetPullRequestFiles',
      responses: { '200': ChangedFileListResponse, default: ErrorResponse },
      summary: 'Get changed files for a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'skip-to': Schema.optionalKey(Schema.String),
          whitespace: Schema.optionalKey(
            Schema.Literals(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all']),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/merge',
    describeRoute({
      operationId: 'repoPullRequestIsMerged',
      responses: { '204': { description: 'pull request has been merged' }, default: ErrorResponse },
      summary: 'Check if a pull request has been merged',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/merge',
    describeRoute({
      operationId: 'repoMergePullRequest',
      responses: { '200': EmptyResponse, '201': EmptyResponse, default: ErrorResponse },
      summary: 'Merge a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MergePullRequestOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/merge',
    describeRoute({
      operationId: 'repoCancelScheduledAutoMerge',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Cancel the scheduled auto merge for the given pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    describeRoute({
      operationId: 'repoGetPullRequestMergeQueueEntry',
      responses: { '200': MergeQueueEntryResponse, default: ErrorResponse },
      summary: 'Get the merge queue entry of a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    describeRoute({
      operationId: 'repoAddPullRequestToMergeQueue',
      responses: {
        '200': MergeQueueEntryResponse,
        '201': MergeQueueEntryResponse,
        default: ErrorResponse,
      },
      summary: 'Add a pull request to the merge queue of its base branch',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddToMergeQueueOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    describeRoute({
      operationId: 'repoRemovePullRequestFromMergeQueue',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove a pull request from the merge queue',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/requested_reviewers',
    describeRoute({
      operationId: 'repoCreatePullReviewRequests',
      responses: { '201': PullReviewListResponse, default: ErrorResponse },
      summary: 'create review requests for a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PullReviewRequestOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/requested_reviewers',
    describeRoute({
      operationId: 'repoDeletePullReviewRequests',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'cancel review requests for a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PullReviewRequestOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews',
    describeRoute({
      operationId: 'repoListPullReviews',
      responses: { '200': PullReviewListResponse, default: ErrorResponse },
      summary: 'List all reviews for a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews',
    describeRoute({
      operationId: 'repoCreatePullReview',
      responses: { '200': PullReviewResponse, default: ErrorResponse },
      summary: 'Create a review to a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreatePullReviewOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    describeRoute({
      operationId: 'repoGetPullReview',
      responses: { '200': PullReviewResponse, default: ErrorResponse },
      summary: 'Get a specific review for a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    describeRoute({
      operationId: 'repoUpdatePullReview',
      responses: { '200': PullReviewResponse, default: ErrorResponse },
      summary: 'Update the body of a submitted review',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdatePullReviewOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    describeRoute({
      operationId: 'repoSubmitPullReview',
      responses: { '200': PullReviewResponse, default: ErrorResponse },
      summary: 'Submit a pending review to a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubmitPullReviewOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    describeRoute({
      operationId: 'repoDeletePullReview',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a specific review from a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/comments',
    describeRoute({
      operationId: 'repoGetPullReviewComments',
      responses: { '200': PullReviewCommentListResponse, default: ErrorResponse },
      summary: 'Get a specific review for a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/dismissals',
    describeRoute({
      operationId: 'repoDismissPullReview',
      responses: { '200': PullReviewResponse, default: ErrorResponse },
      summary: 'Dismiss a review for a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DismissPullReviewOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/undismissals',
    describeRoute({
      operationId: 'repoUnDismissPullReview',
      responses: { '200': PullReviewResponse, default: ErrorResponse },
      summary: 'Cancel to dismiss a review for a pull request',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/update',
    describeRoute({
      operationId: 'repoUpdatePullRequest',
      responses: { '200': EmptyResponse, default: ErrorResponse },
      summary: "Merge PR's baseBranch into headBranch",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ style: Schema.optionalKey(Schema.Literals(['merge', 'rebase'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/push_mirrors',
    describeRoute({
      operationId: 'repoListPushMirrors',
      responses: { '200': PushMirrorListResponse, default: ErrorResponse },
      summary: 'Get all push mirrors of the repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/push_mirrors',
    describeRoute({
      operationId: 'repoAddPushMirror',
      responses: { '200': PushMirrorResponse, default: ErrorResponse },
      summary: 'add a push mirror to the repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreatePushMirrorOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/push_mirrors-sync',
    describeRoute({
      operationId: 'repoPushMirrorSync',
      responses: { '200': EmptyResponse, default: ErrorResponse },
      summary: 'Sync all push mirrored repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/push_mirrors/:name',
    describeRoute({
      operationId: 'repoGetPushMirrorByRemoteName',
      responses: { '200': PushMirrorResponse, default: ErrorResponse },
      summary: 'Get push mirror of the repository by remoteName',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/push_mirrors/:name',
    describeRoute({
      operationId: 'repoDeletePushMirror',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'deletes a push mirror from a repository by remoteName',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/raw/:filepath',
    describeRoute({
      operationId: 'repoGetRawFile',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Returns raw file content.',
        },
        default: ErrorResponse,
      },
      summary: 'Get a file from a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases',
    describeRoute({
      operationId: 'repoListReleases',
      responses: { '200': ReleaseListResponse, default: ErrorResponse },
      summary: "List a repo's releases",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          draft: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'pre-release': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          tag_filter: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/releases',
    describeRoute({
      operationId: 'repoCreateRelease',
      responses: { '201': ReleaseResponse, default: ErrorResponse },
      summary: 'Create a release',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateReleaseOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/latest',
    describeRoute({
      operationId: 'repoGetLatestRelease',
      responses: { '200': ReleaseResponse, default: ErrorResponse },
      summary:
        'Gets the release set as latest, else the most recent non-prerelease, non-draft release of a repository by created_at',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/tags/:tag',
    describeRoute({
      operationId: 'repoGetReleaseByTag',
      responses: { '200': ReleaseResponse, default: ErrorResponse },
      summary: 'Get a release by tag name',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/tags/:tag',
    describeRoute({
      operationId: 'repoDeleteReleaseByTag',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a release by tag name',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id',
    describeRoute({
      operationId: 'repoGetRelease',
      responses: { '200': ReleaseResponse, default: ErrorResponse },
      summary: 'Get a release',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/:id',
    describeRoute({
      operationId: 'repoDeleteRelease',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a release',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/releases/:id',
    describeRoute({
      operationId: 'repoEditRelease',
      responses: { '200': ReleaseResponse, default: ErrorResponse },
      summary: 'Update a release',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditReleaseOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id/assets',
    describeRoute({
      operationId: 'repoListReleaseAttachments',
      responses: { '200': AttachmentListResponse, default: ErrorResponse },
      summary: "List release's attachments",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/releases/:id/assets',
    describeRoute({
      operationId: 'repoCreateReleaseAttachment',
      responses: { '201': AttachmentResponse, default: ErrorResponse },
      summary: 'Create a release attachment',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'attachment to upload' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    describeRoute({
      operationId: 'repoGetReleaseAttachment',
      responses: { '200': AttachmentResponse, default: ErrorResponse },
      summary: 'Get a release attachment',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    describeRoute({
      operationId: 'repoDeleteReleaseAttachment',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a release attachment',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    describeRoute({
      operationId: 'repoEditReleaseAttachment',
      responses: { '201': AttachmentResponse, default: ErrorResponse },
      summary: 'Edit a release attachment',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          attachment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditAttachmentOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/reviewers',
    describeRoute({
      operationId: 'repoGetReviewers',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: 'Return all users that can be requested to review in this repo',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/signing-key.gpg',
    describeRoute({
      operationId: 'repoSigningKey',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'GPG armored public key',
        },
      },
      summary: 'Get signing-key.gpg for given repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/signing-key.pub',
    describeRoute({
      operationId: 'repoSigningKeySSH',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'ssh public key',
        },
      },
      summary: 'Get signing-key.pub for given repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/stargazers',
    describeRoute({
      operationId: 'repoListStargazers',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: "List a repo's stargazers",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/statuses/:sha',
    describeRoute({
      operationId: 'repoListStatuses',
      responses: { '200': CommitStatusListResponse, default: ErrorResponse },
      summary: "Get a commit's statuses",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(
            Schema.Literals([
              'oldest',
              'recentupdate',
              'leastupdate',
              'leastindex',
              'highestindex',
            ]),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['pending', 'success', 'error', 'failure', 'warning']),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/statuses/:sha',
    describeRoute({
      operationId: 'repoCreateStatus',
      responses: { '201': CommitStatusResponse, default: ErrorResponse },
      summary: 'Create a commit status',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateStatusOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/subscribers',
    describeRoute({
      operationId: 'repoListSubscribers',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: "List a repo's watchers",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/subscription',
    describeRoute({
      operationId: 'userCurrentCheckSubscription',
      responses: { '200': WatchInfoResponse, default: ErrorResponse },
      summary: 'Check if the current user is watching a repo',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/subscription',
    describeRoute({
      operationId: 'userCurrentPutSubscription',
      responses: { '200': WatchInfoResponse, default: ErrorResponse },
      summary: 'Watch a repo',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/subscription',
    describeRoute({
      operationId: 'userCurrentDeleteSubscription',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Unwatch a repo',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tag_protections',
    describeRoute({
      operationId: 'repoListTagProtection',
      responses: { '200': TagProtectionListResponse },
      summary: 'List tag protections for a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/tag_protections',
    describeRoute({
      operationId: 'repoCreateTagProtection',
      responses: { '201': TagProtectionResponse, default: ErrorResponse },
      summary: 'Create a tag protections for a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateTagProtectionOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tag_protections/:id',
    describeRoute({
      operationId: 'repoGetTagProtection',
      responses: { '200': TagProtectionResponse, default: ErrorResponse },
      summary: 'Get a specific tag protection for the repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/tag_protections/:id',
    describeRoute({
      operationId: 'repoDeleteTagProtection',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a specific tag protection for the repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/tag_protections/:id',
    describeRoute({
      operationId: 'repoEditTagProtection',
      responses: { '200': TagProtectionResponse, default: ErrorResponse },
      summary: 'Edit a tag protections for a repository. Only fields that are set will be changed',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EditTagProtectionOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tags',
    describeRoute({
      operationId: 'repoListTags',
      responses: { '200': TagListResponse, default: ErrorResponse },
      summary: "List a repository's tags",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/tags',
    describeRoute({
      operationId: 'repoCreateTag',
      responses: { '200': TagResponse, default: ErrorResponse },
      summary: 'Create a new git tag in a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateTagOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tags/:tag',
    describeRoute({
      operationId: 'repoGetTag',
      responses: { '200': TagResponse, default: ErrorResponse },
      summary: 'Get the tag of a repository by tag name',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/tags/:tag',
    describeRoute({
      operationId: 'repoDeleteTag',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Delete a repository's tag by name",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/teams',
    describeRoute({
      operationId: 'repoListTeams',
      responses: { '200': TeamListResponse, default: ErrorResponse },
      summary: "List a repository's teams",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/teams/:team',
    describeRoute({
      operationId: 'repoCheckTeam',
      responses: { '200': TeamResponse, default: ErrorResponse },
      summary: 'Check if a team is assigned to a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, team: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/teams/:team',
    describeRoute({
      operationId: 'repoAddTeam',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Add a team to a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, team: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/teams/:team',
    describeRoute({
      operationId: 'repoDeleteTeam',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a team from a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, team: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/times',
    describeRoute({
      operationId: 'repoTrackedTimes',
      responses: { '200': TrackedTimeListResponse, default: ErrorResponse },
      summary: "List a repo's tracked times",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/times/:user',
    describeRoute({
      deprecated: true,
      operationId: 'userTrackedTimes',
      responses: { '200': TrackedTimeListResponse, default: ErrorResponse },
      summary: "List a user's tracked times in a repo",
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, user: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/topics',
    describeRoute({
      operationId: 'repoListTopics',
      responses: { '200': TopicNamesResponse, default: ErrorResponse },
      summary: 'Get list of topics that a repository has',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/topics',
    describeRoute({
      operationId: 'repoUpdateTopics',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Replace list of topics for a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(RepoTopicOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/topics/:topic',
    describeRoute({
      operationId: 'repoAddTopic',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Add a topic to a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, topic: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/topics/:topic',
    describeRoute({
      operationId: 'repoDeleteTopic',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a topic from a repository',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, topic: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer',
    describeRoute({
      operationId: 'repoTransfer',
      responses: { '202': RepositoryResponse, default: ErrorResponse },
      summary: 'Transfer a repo ownership',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(TransferRepoOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer/accept',
    describeRoute({
      operationId: 'acceptRepoTransfer',
      responses: { '202': RepositoryResponse, default: ErrorResponse },
      summary: 'Accept a repo transfer',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer/reject',
    describeRoute({
      operationId: 'rejectRepoTransfer',
      responses: { '200': RepositoryResponse, default: ErrorResponse },
      summary: 'Reject a repo transfer',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/wiki/new',
    describeRoute({
      operationId: 'repoCreateWikiPage',
      responses: { '201': WikiPageResponse, default: ErrorResponse },
      summary: 'Create a wiki page',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateWikiPageOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/page/:pageName',
    describeRoute({
      operationId: 'repoGetWikiPage',
      responses: { '200': WikiPageResponse, default: ErrorResponse },
      summary: 'Get a wiki page',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, pageName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/wiki/page/:pageName',
    describeRoute({
      operationId: 'repoDeleteWikiPage',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a wiki page',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, pageName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/wiki/page/:pageName',
    describeRoute({
      operationId: 'repoEditWikiPage',
      responses: { '200': WikiPageResponse, default: ErrorResponse },
      summary: 'Edit a wiki page',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, pageName: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateWikiPageOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/pages',
    describeRoute({
      operationId: 'repoGetWikiPages',
      responses: { '200': WikiPageListResponse, default: ErrorResponse },
      summary: 'Get all wiki pages',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/revisions/:pageName',
    describeRoute({
      operationId: 'repoGetWikiPageRevisions',
      responses: { '200': WikiCommitListResponse, default: ErrorResponse },
      summary: 'Get revisions of a wiki page',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, pageName: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:template_owner/:template_repo/generate',
    describeRoute({
      operationId: 'generateRepo',
      responses: { '201': RepositoryResponse, default: ErrorResponse },
      summary: 'Create a repository using a template',
      tags: ['repository'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_owner: Schema.String, template_repo: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenerateRepoOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
