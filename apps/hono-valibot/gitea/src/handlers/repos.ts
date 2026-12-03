import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
        labels: v.optional(v.string()),
        milestones: v.optional(v.string()),
        q: v.optional(v.string()),
        type: v.optional(v.picklist(['issues', 'pulls'])),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        assigned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        mentioned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        review_requested: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        reviewed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        owner: v.optional(v.string()),
        created_by: v.optional(v.string()),
        team: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/repos/migrate', sValidator('json', MigrateRepoOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/repos/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          q: v.string(),
          topic: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeDesc: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          uid: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          priority_owner_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          team_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          starredBy: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          private: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          is_private: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          template: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          archived: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          mode: v.string(),
          exclusive: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort: v.string(),
          order: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', EditRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/artifacts/:artifact_id/zip',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
          order: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs/:job_id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), job_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/jobs/:job_id/logs',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        job_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runners',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          disabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runners/registration-token',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/actions/runners/:runner_id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() })),
    sValidator('json', EditActionRunnerOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          event: v.string(),
          branch: v.string(),
          status: v.string(),
          actor: v.string(),
          head_sha: v.string(),
          exclude_pull_requests: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/runs/:run',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/approve',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/artifacts',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attempt: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt/jobs',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attempt: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/cancel',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/force-cancel',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/jobs',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
          order: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/jobs/:job_id/rerun',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        job_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/runs/:run/logs',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/rerun',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/runs/:run/rerun-failed-jobs',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/secrets',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/secrets/:secretname',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), secretname: v.string() })),
    sValidator('json', CreateOrUpdateSecretOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/secrets/:secretname',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), secretname: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/tasks',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/variables',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/variables/:variablename',
    sValidator(
      'param',
      v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/variables/:variablename',
    sValidator(
      'param',
      v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }),
    ),
    sValidator('json', UpdateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/variables/:variablename',
    sValidator(
      'param',
      v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }),
    ),
    sValidator('json', CreateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/actions/variables/:variablename',
    sValidator(
      'param',
      v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows/:workflow_id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/disable',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/dispatches',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          return_run_details: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          scoped_workflow_source_repo_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    sValidator('json', CreateActionWorkflowDispatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/enable',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/actions/workflows/:workflow_id/runs',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          event: v.string(),
          branch: v.string(),
          status: v.string(),
          actor: v.string(),
          head_sha: v.string(),
          exclude_pull_requests: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          scoped_workflow_source_repo_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/activities/feeds',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/archive/:archive',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), archive: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          path: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/assignees',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/assignees/:assignee',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), assignee: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/avatar',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', UpdateRepoAvatarOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/avatar',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branch_protections',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branch_protections',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateBranchProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branch_protections/priority',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', UpdateBranchProtectionPrioriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branch_protections/:name',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/branch_protections/:name',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/branch_protections/:name',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), name: v.string() })),
    sValidator('json', EditBranchProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branches',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          q: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/branches',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateBranchRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/branches/:branch',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), branch: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/branches/:branch',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), branch: v.string() })),
    sValidator('json', UpdateBranchRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/branches/:branch',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), branch: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/branches/:branch',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), branch: v.string() })),
    sValidator('json', RenameBranchRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/code/search',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.object({
        q: v.string(),
        ref: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators/:collaborator',
    sValidator(
      'param',
      v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/collaborators/:collaborator',
    sValidator(
      'param',
      v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }),
    ),
    sValidator('json', AddCollaboratorOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/collaborators/:collaborator',
    sValidator(
      'param',
      v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/collaborators/:collaborator/permission',
    sValidator(
      'param',
      v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sha: v.string(),
          path: v.string(),
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          until: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          stat: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          verification: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          files: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          not: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:ref/status',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), ref: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:ref/statuses',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), ref: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.picklist(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex']),
          state: v.picklist(['pending', 'success', 'error', 'failure', 'warning']),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/commits/:sha/pull',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), sha: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/compare/:basehead',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), basehead: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          output: v.picklist(['diff', 'patch']),
          verification: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          files: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('query', v.partial(v.object({ ref: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/contents',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', ChangeFilesOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents-ext/:filepath',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), filepath: v.string() })),
    sValidator('query', v.partial(v.object({ ref: v.string(), includes: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/contents/:filepath',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), filepath: v.string() })),
    sValidator('query', v.partial(v.object({ ref: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/contents/:filepath',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), filepath: v.string() })),
    sValidator('json', UpdateFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/contents/:filepath',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), filepath: v.string() })),
    sValidator('json', CreateFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/contents/:filepath',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), filepath: v.string() })),
    sValidator('json', DeleteFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/diffpatch',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', ApplyDiffPatchFileOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/editorconfig/:filepath',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), filepath: v.string() })),
    sValidator('query', v.partial(v.object({ ref: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/file-contents',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('query', v.object({ ref: v.optional(v.string()), body: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/file-contents',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('query', v.partial(v.object({ ref: v.string() }))),
    sValidator('json', GetFilesOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/forks',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/forks',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateForkOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/blobs/:sha',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), sha: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/commits/:sha',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), sha: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          stat: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          verification: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          files: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/commits/:sha.:diffType',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        diffType: v.picklist(['diff', 'patch']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/notes/:sha',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), sha: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          verification: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          files: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/refs',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/refs/:ref',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), ref: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/tags/:sha',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), sha: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/git/trees/:sha',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), sha: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          recursive: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/hooks',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/git',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/git/:id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/hooks/git/:id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/hooks/git/:id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
    sValidator('json', EditGitHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/hooks/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/hooks/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id/deliveries',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/hooks/:id/deliveries/:uuid',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        uuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/hooks/:id/tests',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ ref: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_config',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_config/validate',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issue_templates',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          state: v.picklist(['closed', 'open', 'all']),
          labels: v.string(),
          q: v.string(),
          type: v.picklist(['issues', 'pulls']),
          milestones: v.string(),
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          created_by: v.string(),
          assigned_by: v.string(),
          mentioned_by: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/comments/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditIssueCommentOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/assets',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/comments/:id/assets',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ name: v.string() }))),
    sValidator(
      'form',
      v.object({ attachment: v.pipe(v.file(), v.description('attachment to upload')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditAttachmentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/comments/:id/reactions',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/pinned',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assets',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/assets',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ name: v.string() }))),
    sValidator(
      'form',
      v.object({ attachment: v.pipe(v.file(), v.description('attachment to upload')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditAttachmentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/assignees',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', IssueAssigneesOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/assignees',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', IssueAssigneesOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/assignees/:assignee',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        assignee: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/blocks',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), index: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/blocks',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), index: v.string() })),
    sValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/blocks',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), index: v.string() })),
    sValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/comments',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/comments',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CreateIssueCommentOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/comments/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/comments/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditIssueCommentOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/deadline',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditDeadlineOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/dependencies',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), index: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/dependencies',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), index: v.string() })),
    sValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/dependencies',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), index: v.string() })),
    sValidator('json', IssueMetaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/labels',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/labels',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', IssueLabelsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/labels',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', IssueLabelsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/labels',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/labels/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/lock',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', LockIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/lock',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/pin',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/pin',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/issues/:index/pin/:position',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        position: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/reactions',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/reactions',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/reactions',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditReactionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/stopwatch/delete',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/stopwatch/start',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/stopwatch/stop',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/subscriptions',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/subscriptions/check',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/issues/:index/subscriptions/:user',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/subscriptions/:user',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/timeline',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/issues/:index/times',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          user: v.string(),
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/issues/:index/times',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', AddTimeOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/times',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/issues/:index/times/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/keys',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          key_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          fingerprint: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/keys',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateKeyOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/keys/tokens',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateDeployKeyTokenOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/keys/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/keys/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/labels',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/labels',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateLabelOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/labels/:id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/labels/:id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/labels/:id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
    sValidator('json', EditLabelOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/languages',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/licenses',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/media/:filepath',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), filepath: v.string() })),
    sValidator('query', v.partial(v.object({ ref: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/merge-queue/:branch',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), branch: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/merge-queue/:branch',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), branch: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/merge-upstream',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', MergeUpstreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/milestones',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          state: v.string(),
          name: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/milestones',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateMilestoneOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/milestones/:id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/milestones/:id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/milestones/:id',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
    sValidator('json', EditMilestoneOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/mirror-sync',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/new_pin_allowed',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/notifications',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          all: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'status-types': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'subject-type': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['issue', 'pull', 'commit', 'repository'])),
          ),
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/notifications',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          all: v.string(),
          'status-types': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'to-status': v.string(),
          last_read_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.object({
        state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateProjectOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditProjectOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CreateProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/move',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', MoveProjectColumnsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id/columns/:column_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/default',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/issues/:issue_id/move',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', MoveProjectIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/workflows',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/projects/:id/workflows',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CreateProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.object({
        base_branch: v.optional(v.string()),
        state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
        sort: v.optional(
          v.picklist([
            'oldest',
            'recentupdate',
            'recentclose',
            'leastupdate',
            'mostcomment',
            'leastcomment',
            'priority',
          ]),
        ),
        milestone: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
        poster: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreatePullRequestOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/comments/:id/resolve',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/comments/:id/unresolve',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/pinned',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:base/:head',
    sValidator(
      'param',
      v.object({ owner: v.string(), repo: v.string(), base: v.string(), head: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/pulls/:index',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditPullRequestOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index.:diffType',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        diffType: v.picklist(['diff', 'patch']),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          binary: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/comments/:id/replies',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CreatePullReviewCommentReplyOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/commits',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          verification: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          files: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/files',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'skip-to': v.string(),
          whitespace: v.picklist(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all']),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/merge',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/merge',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', MergePullRequestOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/merge',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', AddToMergeQueueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/merge-queue',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/requested_reviewers',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', PullReviewRequestOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/requested_reviewers',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', PullReviewRequestOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CreatePullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UpdatePullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', SubmitPullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/pulls/:index/reviews/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/comments',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/dismissals',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', DismissPullReviewOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/reviews/:id/undismissals',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/pulls/:index/update',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ style: v.picklist(['merge', 'rebase']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/push_mirrors',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/push_mirrors',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreatePushMirrorOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/push_mirrors-sync',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/push_mirrors/:name',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/push_mirrors/:name',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/raw/:filepath',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), filepath: v.string() })),
    sValidator('query', v.partial(v.object({ ref: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          draft: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'pre-release': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          tag_filter: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/releases',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateReleaseOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/latest',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/tags/:tag',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), tag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/tags/:tag',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), tag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/releases/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditReleaseOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id/assets',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/releases/:id/assets',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ name: v.string() }))),
    sValidator(
      'form',
      v.partial(v.object({ attachment: v.pipe(v.file(), v.description('attachment to upload')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditAttachmentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/reviewers',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/signing-key.gpg',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/signing-key.pub',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/stargazers',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/statuses/:sha',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), sha: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.picklist(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex']),
          state: v.picklist(['pending', 'success', 'error', 'failure', 'warning']),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/statuses/:sha',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), sha: v.string() })),
    sValidator('json', CreateStatusOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/subscribers',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/subscription',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/subscription',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/subscription',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tag_protections',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/tag_protections',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateTagProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tag_protections/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/tag_protections/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/tag_protections/:id',
    sValidator(
      'param',
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', EditTagProtectionOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tags',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/tags',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateTagOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/tags/:tag',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), tag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/tags/:tag',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), tag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/teams',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/teams/:team',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), team: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/teams/:team',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), team: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/teams/:team',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), team: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/times',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          user: v.string(),
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/times/:user',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/topics',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/topics',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', RepoTopicOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repos/:owner/:repo/topics/:topic',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), topic: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/topics/:topic',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), topic: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', TransferRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer/accept',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/transfer/reject',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:owner/:repo/wiki/new',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator('json', CreateWikiPageOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/page/:pageName',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), pageName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repos/:owner/:repo/wiki/page/:pageName',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), pageName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repos/:owner/:repo/wiki/page/:pageName',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), pageName: v.string() })),
    sValidator('json', CreateWikiPageOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/pages',
    sValidator('param', v.object({ owner: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repos/:owner/:repo/wiki/revisions/:pageName',
    sValidator('param', v.object({ owner: v.string(), repo: v.string(), pageName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repos/:template_owner/:template_repo/generate',
    sValidator('param', v.object({ template_owner: v.string(), template_repo: v.string() })),
    sValidator('json', GenerateRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
