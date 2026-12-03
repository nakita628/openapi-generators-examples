import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
        labels: z.string().exactOptional(),
        milestones: z.string().exactOptional(),
        q: z.string().exactOptional(),
        type: z.enum(['issues', 'pulls']).exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        assigned: z.stringbool().default(false).exactOptional(),
        created: z.stringbool().default(false).exactOptional(),
        mentioned: z.stringbool().default(false).exactOptional(),
        review_requested: z.stringbool().default(false).exactOptional(),
        reviewed: z.stringbool().default(false).exactOptional(),
        owner: z.string().exactOptional(),
        created_by: z.string().exactOptional(),
        team: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/repos/migrate', sValidator('json', MigrateRepoOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/repos/search',
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        topic: z.stringbool().exactOptional(),
        includeDesc: z.stringbool().exactOptional(),
        uid: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        priority_owner_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        team_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        starredBy: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        private: z.stringbool().exactOptional(),
        is_private: z.stringbool().exactOptional(),
        template: z.stringbool().exactOptional(),
        archived: z.stringbool().exactOptional(),
        mode: z.string().exactOptional(),
        exclusive: z.stringbool().exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', EditRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id/zip',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs/:job_id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), job_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs/:job_id/logs',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        job_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runners',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('query', z.object({ disabled: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runners/registration-token',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), runner_id: z.string() })),
    sValidator('json', EditActionRunnerOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        event: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        status: z.string().exactOptional(),
        actor: z.string().exactOptional(),
        head_sha: z.string().exactOptional(),
        exclude_pull_requests: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/runs/:run',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/approve',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/artifacts',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attempt: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt/jobs',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attempt: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/cancel',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/force-cancel',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/jobs',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/jobs/:job_id/rerun',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        job_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/logs',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/rerun',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/rerun-failed-jobs',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/secrets',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/secrets/:secretname',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), secretname: z.string() })),
    sValidator('json', CreateOrUpdateSecretOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/secrets/:secretname',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), secretname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/tasks',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/variables',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/variables/:variablename',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/variables/:variablename',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }),
    ),
    sValidator('json', UpdateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/variables/:variablename',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }),
    ),
    sValidator('json', CreateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/variables/:variablename',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows/:workflow_id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/disable',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/dispatches',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() })),
    sValidator(
      'query',
      z.object({
        return_run_details: z.stringbool().exactOptional(),
        scoped_workflow_source_repo_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    sValidator('json', CreateActionWorkflowDispatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/enable',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/runs',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() })),
    sValidator(
      'query',
      z.object({
        event: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        status: z.string().exactOptional(),
        actor: z.string().exactOptional(),
        head_sha: z.string().exactOptional(),
        exclude_pull_requests: z.stringbool().exactOptional(),
        scoped_workflow_source_repo_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/activities/feeds',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/archive/:archive',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), archive: z.string() })),
    sValidator(
      'query',
      z.object({
        path: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/assignees',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/assignees/:assignee',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), assignee: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/avatar',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', UpdateRepoAvatarOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/avatar',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branch_protections',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branch_protections',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateBranchProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branch_protections/priority',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', UpdateBranchProtectionPrioriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branch_protections/:name',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/branch_protections/:name',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/branch_protections/:name',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), name: z.string() })),
    sValidator('json', EditBranchProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branches',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branches',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateBranchRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branches/:branch',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), branch: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/branches/:branch',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), branch: z.string() })),
    sValidator('json', UpdateBranchRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/branches/:branch',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), branch: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/branches/:branch',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), branch: z.string() })),
    sValidator('json', RenameBranchRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/code/search',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        q: z.string(),
        ref: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators/:collaborator',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/collaborators/:collaborator',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }),
    ),
    sValidator('json', AddCollaboratorOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/collaborators/:collaborator',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators/:collaborator/permission',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        sha: z.string().exactOptional(),
        path: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        stat: z.stringbool().exactOptional(),
        verification: z.stringbool().exactOptional(),
        files: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        not: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:ref/status',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), ref: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:ref/statuses',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), ref: z.string() })),
    sValidator(
      'query',
      z.object({
        sort: z
          .enum(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex'])
          .exactOptional(),
        state: z.enum(['pending', 'success', 'error', 'failure', 'warning']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:sha/pull',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), sha: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/compare/:basehead',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), basehead: z.string() })),
    sValidator(
      'query',
      z.object({
        output: z.enum(['diff', 'patch']).exactOptional(),
        verification: z.stringbool().exactOptional(),
        files: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('query', z.object({ ref: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/contents',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', ChangeFilesOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents-ext/:filepath',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), filepath: z.string() })),
    sValidator(
      'query',
      z.object({ ref: z.string().exactOptional(), includes: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents/:filepath',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), filepath: z.string() })),
    sValidator('query', z.object({ ref: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/contents/:filepath',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), filepath: z.string() })),
    sValidator('json', UpdateFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/contents/:filepath',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), filepath: z.string() })),
    sValidator('json', CreateFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/contents/:filepath',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), filepath: z.string() })),
    sValidator('json', DeleteFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/diffpatch',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', ApplyDiffPatchFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/editorconfig/:filepath',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), filepath: z.string() })),
    sValidator('query', z.object({ ref: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/file-contents',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('query', z.object({ ref: z.string().exactOptional(), body: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/file-contents',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('query', z.object({ ref: z.string().exactOptional() })),
    sValidator('json', GetFilesOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/forks',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/forks',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateForkOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/blobs/:sha',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), sha: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/commits/:sha',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), sha: z.string() })),
    sValidator(
      'query',
      z.object({
        stat: z.stringbool().exactOptional(),
        verification: z.stringbool().exactOptional(),
        files: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/commits/:sha.:diffType',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        sha: z.string(),
        diffType: z.enum(['diff', 'patch']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/notes/:sha',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), sha: z.string() })),
    sValidator(
      'query',
      z.object({
        verification: z.stringbool().exactOptional(),
        files: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/refs',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/refs/:ref',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), ref: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/tags/:sha',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), sha: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/trees/:sha',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), sha: z.string() })),
    sValidator(
      'query',
      z.object({
        recursive: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/hooks',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/git',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/git/:id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/hooks/git/:id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/hooks/git/:id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), id: z.string() })),
    sValidator('json', EditGitHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/hooks/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/hooks/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', EditHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id/deliveries',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id/deliveries/:uuid',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        uuid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/hooks/:id/tests',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('query', z.object({ ref: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_config',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_config/validate',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_templates',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        state: z.enum(['closed', 'open', 'all']).exactOptional(),
        labels: z.string().exactOptional(),
        q: z.string().exactOptional(),
        type: z.enum(['issues', 'pulls']).exactOptional(),
        milestones: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        created_by: z.string().exactOptional(),
        assigned_by: z.string().exactOptional(),
        mentioned_by: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/comments/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', EditIssueCommentOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/assets',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/comments/:id/assets',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({ attachment: z.file().meta({ description: 'attachment to upload' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        attachment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        attachment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        attachment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EditAttachmentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/pinned',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', EditIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assets',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/assets',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({ attachment: z.file().meta({ description: 'attachment to upload' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        attachment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        attachment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        attachment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EditAttachmentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/assignees',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', IssueAssigneesOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/assignees',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', IssueAssigneesOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assignees/:assignee',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        assignee: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/blocks',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), index: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/blocks',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), index: z.string() })),
    sValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/blocks',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), index: z.string() })),
    sValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/comments',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/comments',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', CreateIssueCommentOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/comments/:id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/comments/:id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EditIssueCommentOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/deadline',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', EditDeadlineOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/dependencies',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), index: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/dependencies',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), index: z.string() })),
    sValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/dependencies',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), index: z.string() })),
    sValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/labels',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/labels',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', IssueLabelsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/labels',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', IssueLabelsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/labels',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/labels/:id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/lock',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', LockIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/lock',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/pin',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/pin',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/pin/:position',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        position: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/reactions',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/reactions',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/reactions',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/stopwatch/delete',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/stopwatch/start',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/stopwatch/stop',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/subscriptions',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/subscriptions/check',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/subscriptions/:user',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        user: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/subscriptions/:user',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        user: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/timeline',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/times',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        user: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/times',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', AddTimeOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/times',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/times/:id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/keys',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        key_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fingerprint: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/keys',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateKeyOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/keys/tokens',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateDeployKeyTokenOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/keys/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/keys/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/labels',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/labels',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateLabelOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/labels/:id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/labels/:id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/labels/:id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), id: z.string() })),
    sValidator('json', EditLabelOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/languages',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/licenses',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/media/:filepath',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), filepath: z.string() })),
    sValidator('query', z.object({ ref: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/merge-queue/:branch',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), branch: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/merge-queue/:branch',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), branch: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/merge-upstream',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', MergeUpstreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/milestones',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        state: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/milestones',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateMilestoneOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/milestones/:id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/milestones/:id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/milestones/:id',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), id: z.string() })),
    sValidator('json', EditMilestoneOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/mirror-sync',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/new_pin_allowed',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/notifications',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        all: z.stringbool().exactOptional(),
        'status-types': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'subject-type': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['issue', 'pull', 'commit', 'repository'])),
          )
          .exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/notifications',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        all: z.string().exactOptional(),
        'status-types': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'to-status': z.string().exactOptional(),
        last_read_at: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateProjectOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', EditProjectOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', CreateProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/move',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', MoveProjectColumnsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EditProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/default',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
        issue_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        column_id: z.coerce.bigint().pipe(z.int64()),
        issue_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/issues/:issue_id/move',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        issue_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', MoveProjectIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/workflows',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/workflows',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', CreateProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        workflow_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        workflow_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        workflow_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EditProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        base_branch: z.string().exactOptional(),
        state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
        sort: z
          .enum([
            'oldest',
            'recentupdate',
            'recentclose',
            'leastupdate',
            'mostcomment',
            'leastcomment',
            'priority',
          ])
          .exactOptional(),
        milestone: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        poster: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreatePullRequestOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/comments/:id/resolve',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/comments/:id/unresolve',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/pinned',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:base/:head',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), base: z.string(), head: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/pulls/:index',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', EditPullRequestOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index.:diffType',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        diffType: z.enum(['diff', 'patch']),
      }),
    ),
    sValidator('query', z.object({ binary: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/comments/:id/replies',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', CreatePullReviewCommentReplyOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/commits',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        verification: z.stringbool().exactOptional(),
        files: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/files',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        'skip-to': z.string().exactOptional(),
        whitespace: z
          .enum(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all'])
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/merge',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/merge',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', MergePullRequestOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/merge',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', AddToMergeQueueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/requested_reviewers',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', PullReviewRequestOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/requested_reviewers',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', PullReviewRequestOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', CreatePullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', UpdatePullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', SubmitPullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/comments',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/dismissals',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', DismissPullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/undismissals',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/update',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('query', z.object({ style: z.enum(['merge', 'rebase']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/push_mirrors',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/push_mirrors',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreatePushMirrorOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/push_mirrors-sync',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/push_mirrors/:name',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/push_mirrors/:name',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/raw/:filepath',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), filepath: z.string() })),
    sValidator('query', z.object({ ref: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        draft: z.stringbool().exactOptional(),
        'pre-release': z.stringbool().exactOptional(),
        tag_filter: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/releases',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateReleaseOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/latest',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/tags/:tag',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), tag: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/tags/:tag',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), tag: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/releases/:id',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', EditReleaseOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id/assets',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/releases/:id/assets',
    sValidator(
      'param',
      z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        attachment: z.file().meta({ description: 'attachment to upload' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        attachment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        attachment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        attachment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EditAttachmentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/reviewers',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/signing-key.gpg',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/signing-key.pub',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/stargazers',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/statuses/:sha',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), sha: z.string() })),
    sValidator(
      'query',
      z.object({
        sort: z
          .enum(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex'])
          .exactOptional(),
        state: z.enum(['pending', 'success', 'error', 'failure', 'warning']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/statuses/:sha',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), sha: z.string() })),
    sValidator('json', CreateStatusOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/subscribers',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/subscription',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/subscription',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/subscription',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tag_protections',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/tag_protections',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateTagProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tag_protections/:id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/tag_protections/:id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/tag_protections/:id',
    sValidator(
      'param',
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', EditTagProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tags',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/tags',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateTagOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tags/:tag',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), tag: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/tags/:tag',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), tag: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/teams',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/teams/:team',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), team: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/teams/:team',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), team: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/teams/:team',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), team: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/times',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        user: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/times/:user',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/topics',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/topics',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', RepoTopicOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/topics/:topic',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), topic: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/topics/:topic',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), topic: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', TransferRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer/accept',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer/reject',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/wiki/new',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator('json', CreateWikiPageOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/page/:pageName',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), pageName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/wiki/page/:pageName',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), pageName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/wiki/page/:pageName',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), pageName: z.string() })),
    sValidator('json', CreateWikiPageOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/pages',
    sValidator('param', z.object({ owner: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/revisions/:pageName',
    sValidator('param', z.object({ owner: z.string(), repo: z.string(), pageName: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:template_owner/:template_repo/generate',
    sValidator('param', z.object({ template_owner: z.string(), template_repo: z.string() })),
    sValidator('json', GenerateRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
