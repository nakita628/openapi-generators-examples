import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
} from '../components'

export const reposHandler = new Hono()
  .get(
    '/repos/issues/search',
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('all')], {
            default: 'open',
          }),
        ),
        labels: Type.Optional(Type.String()),
        milestones: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        type: Type.Optional(Type.Union([Type.Literal('issues'), Type.Literal('pulls')])),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        before: Type.Optional(Type.String({ format: 'date-time' })),
        assigned: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mentioned: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        review_requested: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        reviewed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        owner: Type.Optional(Type.String()),
        created_by: Type.Optional(Type.String()),
        team: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/repos/migrate', tbValidator('json', MigrateRepoOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/repos/search',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String()),
        topic: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeDesc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        uid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        priority_owner_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        team_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        starredBy: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        private: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_private: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        template: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mode: Type.Optional(Type.String()),
        exclusive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', EditRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), artifact_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), artifact_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id/zip',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), artifact_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs/:job_id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), job_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs/:job_id/logs',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        job_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runners',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        disabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runners/registration-token',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), runner_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), runner_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), runner_id: Type.String() }),
    ),
    tbValidator('json', EditActionRunnerOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        event: Type.Optional(Type.String()),
        branch: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        actor: Type.Optional(Type.String()),
        head_sha: Type.Optional(Type.String()),
        exclude_pull_requests: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/runs/:run',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/approve',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/artifacts',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attempt: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt/jobs',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attempt: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/cancel',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/force-cancel',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/jobs',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/jobs/:job_id/rerun',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        job_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/logs',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/rerun',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/rerun-failed-jobs',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        run: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/secrets',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/secrets/:secretname',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), secretname: Type.String() }),
    ),
    tbValidator('json', CreateOrUpdateSecretOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/secrets/:secretname',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), secretname: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/tasks',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/variables',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/variables/:variablename',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), variablename: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/variables/:variablename',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), variablename: Type.String() }),
    ),
    tbValidator('json', UpdateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/variables/:variablename',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), variablename: Type.String() }),
    ),
    tbValidator('json', CreateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/variables/:variablename',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), variablename: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows/:workflow_id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), workflow_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/disable',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), workflow_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/dispatches',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), workflow_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        return_run_details: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        scoped_workflow_source_repo_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', CreateActionWorkflowDispatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/enable',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), workflow_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/runs',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), workflow_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        event: Type.Optional(Type.String()),
        branch: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        actor: Type.Optional(Type.String()),
        head_sha: Type.Optional(Type.String()),
        exclude_pull_requests: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        scoped_workflow_source_repo_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/activities/feeds',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String({ format: 'date' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/archive/:archive',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), archive: Type.String() }),
    ),
    tbValidator('query', Type.Object({ path: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/assignees',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/assignees/:assignee',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), assignee: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/avatar',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', UpdateRepoAvatarOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/avatar',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branch_protections',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branch_protections',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateBranchProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branch_protections/priority',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', UpdateBranchProtectionPrioriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branch_protections/:name',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/branch_protections/:name',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/branch_protections/:name',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), name: Type.String() }),
    ),
    tbValidator('json', EditBranchProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branches',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        q: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branches',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateBranchRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branches/:branch',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), branch: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/branches/:branch',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), branch: Type.String() }),
    ),
    tbValidator('json', UpdateBranchRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/branches/:branch',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), branch: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/branches/:branch',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), branch: Type.String() }),
    ),
    tbValidator('json', RenameBranchRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/code/search',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        q: Type.String(),
        ref: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators/:collaborator',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), collaborator: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/collaborators/:collaborator',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), collaborator: Type.String() }),
    ),
    tbValidator('json', AddCollaboratorOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/collaborators/:collaborator',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), collaborator: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators/:collaborator/permission',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), collaborator: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sha: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        stat: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        verification: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        files: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        not: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:ref/status',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), ref: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:ref/statuses',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), ref: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union([
            Type.Literal('oldest'),
            Type.Literal('recentupdate'),
            Type.Literal('leastupdate'),
            Type.Literal('leastindex'),
            Type.Literal('highestindex'),
          ]),
        ),
        state: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('success'),
            Type.Literal('error'),
            Type.Literal('failure'),
            Type.Literal('warning'),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:sha/pull',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), sha: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/compare/:basehead',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), basehead: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        output: Type.Optional(Type.Union([Type.Literal('diff'), Type.Literal('patch')])),
        verification: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        files: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('query', Type.Object({ ref: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/contents',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', ChangeFilesOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents-ext/:filepath',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), filepath: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({ ref: Type.Optional(Type.String()), includes: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents/:filepath',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), filepath: Type.String() }),
    ),
    tbValidator('query', Type.Object({ ref: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/contents/:filepath',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), filepath: Type.String() }),
    ),
    tbValidator('json', UpdateFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/contents/:filepath',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), filepath: Type.String() }),
    ),
    tbValidator('json', CreateFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/contents/:filepath',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), filepath: Type.String() }),
    ),
    tbValidator('json', DeleteFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/diffpatch',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', ApplyDiffPatchFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/editorconfig/:filepath',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), filepath: Type.String() }),
    ),
    tbValidator('query', Type.Object({ ref: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/file-contents',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('query', Type.Object({ ref: Type.Optional(Type.String()), body: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/file-contents',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('query', Type.Object({ ref: Type.Optional(Type.String()) })),
    tbValidator('json', GetFilesOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/forks',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/forks',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateForkOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/blobs/:sha',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), sha: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/commits/:sha',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), sha: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        stat: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        verification: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        files: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/commits/:sha.:diffType',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        sha: Type.String(),
        diffType: Type.Union([Type.Literal('diff'), Type.Literal('patch')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/notes/:sha',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), sha: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        verification: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        files: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/refs',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/refs/:ref',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), ref: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/tags/:sha',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), sha: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/trees/:sha',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), sha: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        recursive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/hooks',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/git',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/git/:id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/hooks/git/:id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/hooks/git/:id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), id: Type.String() }),
    ),
    tbValidator('json', EditGitHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/hooks/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/hooks/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id/deliveries',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id/deliveries/:uuid',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/hooks/:id/tests',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ ref: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_config',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_config/validate',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_templates',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([Type.Literal('closed'), Type.Literal('open'), Type.Literal('all')]),
        ),
        labels: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        type: Type.Optional(Type.Union([Type.Literal('issues'), Type.Literal('pulls')])),
        milestones: Type.Optional(Type.String()),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        before: Type.Optional(Type.String({ format: 'date-time' })),
        created_by: Type.Optional(Type.String()),
        assigned_by: Type.Optional(Type.String()),
        mentioned_by: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        before: Type.Optional(Type.String({ format: 'date-time' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/comments/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditIssueCommentOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/assets',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/comments/:id/assets',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    tbValidator(
      'form',
      Type.Object({ attachment: Type.String({ description: 'attachment to upload' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditAttachmentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/pinned',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assets',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/assets',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    tbValidator(
      'form',
      Type.Object({ attachment: Type.String({ description: 'attachment to upload' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditAttachmentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/assignees',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', IssueAssigneesOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/assignees',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', IssueAssigneesOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assignees/:assignee',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        assignee: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/blocks',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), index: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/blocks',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), index: Type.String() }),
    ),
    tbValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/blocks',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), index: Type.String() }),
    ),
    tbValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/comments',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        before: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/comments',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CreateIssueCommentOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/comments/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/comments/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditIssueCommentOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/deadline',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditDeadlineOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/dependencies',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), index: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/dependencies',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), index: Type.String() }),
    ),
    tbValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/dependencies',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), index: Type.String() }),
    ),
    tbValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/labels',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/labels',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', IssueLabelsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/labels',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', IssueLabelsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/labels',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/labels/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/lock',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', LockIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/lock',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/pin',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/pin',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/pin/:position',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        position: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/reactions',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/reactions',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/reactions',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/stopwatch/delete',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/stopwatch/start',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/stopwatch/stop',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/subscriptions',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/subscriptions/check',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/subscriptions/:user',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/subscriptions/:user',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        user: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/timeline',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/times',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        user: Type.Optional(Type.String()),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        before: Type.Optional(Type.String({ format: 'date-time' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/times',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', AddTimeOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/times',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/times/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/keys',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fingerprint: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/keys',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateKeyOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/keys/tokens',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateDeployKeyTokenOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/keys/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/keys/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/labels',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/labels',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateLabelOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/labels/:id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/labels/:id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/labels/:id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), id: Type.String() }),
    ),
    tbValidator('json', EditLabelOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/languages',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/licenses',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/media/:filepath',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), filepath: Type.String() }),
    ),
    tbValidator('query', Type.Object({ ref: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/merge-queue/:branch',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), branch: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/merge-queue/:branch',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), branch: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/merge-upstream',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', MergeUpstreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/milestones',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/milestones',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateMilestoneOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/milestones/:id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/milestones/:id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/milestones/:id',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), id: Type.String() }),
    ),
    tbValidator('json', EditMilestoneOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/mirror-sync',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/new_pin_allowed',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/notifications',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        all: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'status-types': Type.Optional(Type.Array(Type.String())),
        'subject-type': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('issue'),
              Type.Literal('pull'),
              Type.Literal('commit'),
              Type.Literal('repository'),
            ]),
          ),
        ),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        before: Type.Optional(Type.String({ format: 'date-time' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/notifications',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        all: Type.Optional(Type.String()),
        'status-types': Type.Optional(Type.Array(Type.String())),
        'to-status': Type.Optional(Type.String()),
        last_read_at: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('all')], {
            default: 'open',
          }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateProjectOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditProjectOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CreateProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/move',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', MoveProjectColumnsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        column_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        column_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        column_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/default',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        column_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        column_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues/:issue_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        column_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        issue_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues/:issue_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        column_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        issue_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/issues/:issue_id/move',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        issue_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', MoveProjectIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/workflows',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/workflows',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CreateProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        workflow_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        workflow_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        workflow_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        base_branch: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('all')], {
            default: 'open',
          }),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('oldest'),
            Type.Literal('recentupdate'),
            Type.Literal('recentclose'),
            Type.Literal('leastupdate'),
            Type.Literal('mostcomment'),
            Type.Literal('leastcomment'),
            Type.Literal('priority'),
          ]),
        ),
        milestone: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        labels: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        poster: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreatePullRequestOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/comments/:id/resolve',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/comments/:id/unresolve',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/pinned',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:base/:head',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        base: Type.String(),
        head: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/pulls/:index',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditPullRequestOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index.:diffType',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        diffType: Type.Union([Type.Literal('diff'), Type.Literal('patch')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        binary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/comments/:id/replies',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CreatePullReviewCommentReplyOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/commits',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        verification: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        files: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/files',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'skip-to': Type.Optional(Type.String()),
        whitespace: Type.Optional(
          Type.Union([
            Type.Literal('ignore-all'),
            Type.Literal('ignore-change'),
            Type.Literal('ignore-eol'),
            Type.Literal('show-all'),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/merge',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/merge',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', MergePullRequestOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/merge',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', AddToMergeQueueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/requested_reviewers',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PullReviewRequestOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/requested_reviewers',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PullReviewRequestOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CreatePullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdatePullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SubmitPullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/comments',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/dismissals',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DismissPullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/undismissals',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/update',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        style: Type.Optional(Type.Union([Type.Literal('merge'), Type.Literal('rebase')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/push_mirrors',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/push_mirrors',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreatePushMirrorOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/push_mirrors-sync',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/push_mirrors/:name',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/push_mirrors/:name',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/raw/:filepath',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), filepath: Type.String() }),
    ),
    tbValidator('query', Type.Object({ ref: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        draft: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'pre-release': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tag_filter: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/releases',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateReleaseOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/latest',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/tags/:tag',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), tag: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/tags/:tag',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), tag: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/releases/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditReleaseOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id/assets',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/releases/:id/assets',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    tbValidator(
      'form',
      Type.Object({
        attachment: Type.Optional(Type.String({ description: 'attachment to upload' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditAttachmentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/reviewers',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/signing-key.gpg',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/signing-key.pub',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/stargazers',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/statuses/:sha',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), sha: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union([
            Type.Literal('oldest'),
            Type.Literal('recentupdate'),
            Type.Literal('leastupdate'),
            Type.Literal('leastindex'),
            Type.Literal('highestindex'),
          ]),
        ),
        state: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('success'),
            Type.Literal('error'),
            Type.Literal('failure'),
            Type.Literal('warning'),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/statuses/:sha',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), sha: Type.String() }),
    ),
    tbValidator('json', CreateStatusOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/subscribers',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/subscription',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/subscription',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/subscription',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tag_protections',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/tag_protections',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateTagProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tag_protections/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/tag_protections/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/tag_protections/:id',
    tbValidator(
      'param',
      Type.Object({
        owner: Type.String(),
        repo: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', EditTagProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tags',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/tags',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateTagOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tags/:tag',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), tag: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/tags/:tag',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), tag: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/teams',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/teams/:team',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), team: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/teams/:team',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), team: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/teams/:team',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), team: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/times',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        user: Type.Optional(Type.String()),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        before: Type.Optional(Type.String({ format: 'date-time' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/times/:user',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), user: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/topics',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/topics',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', RepoTopicOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/topics/:topic',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), topic: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/topics/:topic',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), topic: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', TransferRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer/accept',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer/reject',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/wiki/new',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator('json', CreateWikiPageOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/page/:pageName',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), pageName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/wiki/page/:pageName',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), pageName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/wiki/page/:pageName',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), pageName: Type.String() }),
    ),
    tbValidator('json', CreateWikiPageOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/pages',
    tbValidator('param', Type.Object({ owner: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/revisions/:pageName',
    tbValidator(
      'param',
      Type.Object({ owner: Type.String(), repo: Type.String(), pageName: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:template_owner/:template_repo/generate',
    tbValidator(
      'param',
      Type.Object({ template_owner: Type.String(), template_repo: Type.String() }),
    ),
    tbValidator('json', GenerateRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
