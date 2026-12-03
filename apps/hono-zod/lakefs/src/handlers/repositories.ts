import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  RepositoryMetadataSetSchema,
  RepositoryMetadataKeysSchema,
  RepositoryCreationSchema,
  PathListSchema,
  UpdateObjectUserMetadataSchema,
  ObjectCopyCreationSchema,
  ObjectStageCreationSchema,
  ResetCreationSchema,
  RevertCreationSchema,
  CherryPickCreationSchema,
  CommitCreationSchema,
  CommitRecordCreationSchema,
  MergeSchema,
  BranchCreationSchema,
  TagCreationSchema,
  RefsRestoreSchema,
  StagingMetadataSchema,
  PrepareGCUncommittedRequestSchema,
  GarbageCollectionRulesSchema,
  BranchProtectionRuleSchema,
  ImportCreationSchema,
  UploadPartFromSchema,
  UploadPartCopyFromSchema,
  CompletePresignMultipartUploadSchema,
  AbortPresignMultipartUploadSchema,
  PullRequestBasicSchema,
  PullRequestCreationSchema,
} from '../components'

export const repositoriesHandler = new Hono()
  .get(
    '/repositories',
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories',
    sValidator('query', z.object({ bare: z.stringbool().default(false).exactOptional() })),
    sValidator('json', RepositoryCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/metadata',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', RepositoryMetadataSetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/metadata',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', RepositoryMetadataKeysSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/settings/gc_rules',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/settings/gc_rules',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', GarbageCollectionRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/settings/gc_rules',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/settings/branch_protection',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/settings/branch_protection',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    sValidator('json', z.array(BranchProtectionRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/refs/dump',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/refs/restore',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', RefsRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/dump',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('query', z.object({ task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/dump',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/restore',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('query', z.object({ task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/restore',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', RefsRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/tags',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/tags',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', TagCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/tags/:tag',
    sValidator('param', z.object({ repository: z.string(), tag: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/tags/:tag',
    sValidator('param', z.object({ repository: z.string(), tag: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        show_hidden: z
          .stringbool()
          .default(false)
          .meta({
            description: 'When set - list all branches including hidden branches. *EXPERIMENTAL*',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', BranchCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/commits',
    sValidator('param', z.object({ repository: z.string(), ref: z.string() })),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        objects: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        prefixes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z.stringbool().exactOptional(),
        first_parent: z.stringbool().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        stop_at: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/commits',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('query', z.object({ source_metarange: z.string().exactOptional() })),
    sValidator('json', CommitCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/commits',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', CommitRecordCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('json', ResetCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/hard_reset',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator(
      'query',
      z.object({ ref: z.string(), force: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/revert',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('json', RevertCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/cherry-pick',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('json', CherryPickCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    sValidator(
      'param',
      z.object({ repository: z.string(), sourceRef: z.string(), destinationBranch: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    sValidator(
      'param',
      z.object({ repository: z.string(), sourceRef: z.string(), destinationBranch: z.string() }),
    ),
    sValidator('json', MergeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/diff',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        prefix: z.string().exactOptional(),
        delimiter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:leftRef/diff/:rightRef',
    sValidator(
      'param',
      z.object({ repository: z.string(), leftRef: z.string(), rightRef: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        prefix: z.string().exactOptional(),
        delimiter: z.string().exactOptional(),
        type: z.enum(['two_dot', 'three_dot']).default('three_dot').exactOptional(),
        include_right_stats: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/commits/:commitId',
    sValidator('param', z.object({ repository: z.string(), commitId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects',
    sValidator('param', z.object({ repository: z.string(), ref: z.string() })),
    sValidator('query', z.object({ path: z.string(), presign: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        range: z
          .string()
          .regex(/^bytes=((\d*-\d*,? ?)+)$/)
          .exactOptional(),
        'if-none-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/repositories/:repository/refs/:ref/objects',
    sValidator('param', z.object({ repository: z.string(), ref: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    sValidator(
      'header',
      z.object({
        range: z
          .string()
          .regex(/^bytes=((\d*-\d*,? ?)+)$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/staging/pmpu',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator(
      'query',
      z.object({
        path: z.string(),
        parts: z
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
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    sValidator(
      'param',
      z.object({ repository: z.string(), branch: z.string(), uploadId: z.string() }),
    ),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('json', CompletePresignMultipartUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    sValidator(
      'param',
      z.object({ repository: z.string(), branch: z.string(), uploadId: z.string() }),
    ),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('json', AbortPresignMultipartUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber',
    sValidator(
      'param',
      z.object({
        repository: z.string(),
        branch: z.string(),
        uploadId: z.string(),
        partNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        ),
      }),
    ),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('json', UploadPartFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber/copy',
    sValidator(
      'param',
      z.object({
        repository: z.string(),
        branch: z.string(),
        uploadId: z.string(),
        partNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        ),
      }),
    ),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('json', UploadPartCopyFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/staging/backing',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('query', z.object({ path: z.string(), presign: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/backing',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    sValidator(
      'header',
      z.object({
        'if-none-match': z.string().exactOptional(),
        'if-match': z.string().exactOptional(),
      }),
    ),
    sValidator('json', StagingMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/import',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('query', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/import',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('json', ImportCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/import',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('query', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/objects/stage_allowed',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/objects',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('json', ObjectStageCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator(
      'query',
      z.object({
        path: z.string(),
        storageClass: z.string().exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-none-match': z.string().exactOptional(),
        'if-match': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        content: z
          .file()
          .meta({ description: 'Only a single file per upload which must be named "content".' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/objects',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator(
      'query',
      z.object({
        path: z.string(),
        force: z.stringbool().default(false).exactOptional(),
        no_tombstone: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/delete',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator(
      'query',
      z.object({
        force: z.stringbool().default(false).exactOptional(),
        no_tombstone: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', PathListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/copy',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('query', z.object({ dest_path: z.string() })),
    sValidator('json', ObjectCopyCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/stat',
    sValidator('param', z.object({ repository: z.string(), ref: z.string() })),
    sValidator(
      'query',
      z.object({
        path: z.string(),
        user_metadata: z.stringbool().default(true).exactOptional(),
        presign: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/objects/stat/user_metadata',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('json', UpdateObjectUserMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/underlyingProperties',
    sValidator('param', z.object({ repository: z.string(), ref: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/ls',
    sValidator('param', z.object({ repository: z.string(), ref: z.string() })),
    sValidator(
      'query',
      z.object({
        user_metadata: z.stringbool().default(true).exactOptional(),
        presign: z.stringbool().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        delimiter: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/refs/:branch/symlink',
    sValidator('param', z.object({ repository: z.string(), branch: z.string() })),
    sValidator('query', z.object({ location: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        branch: z.string().exactOptional(),
        commit: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id',
    sValidator('param', z.object({ repository: z.string(), run_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks',
    sValidator('param', z.object({ repository: z.string(), run_id: z.string() })),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks/:hook_run_id/output',
    sValidator(
      'param',
      z.object({ repository: z.string(), run_id: z.string(), hook_run_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/object/:type/:object_id',
    sValidator(
      'param',
      z.object({
        repository: z.string(),
        object_id: z.string(),
        type: z.enum(['range', 'meta_range']),
      }),
    ),
    sValidator('query', z.object({ presign: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/meta_range/:meta_range',
    sValidator('param', z.object({ repository: z.string(), meta_range: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/range/:range',
    sValidator('param', z.object({ repository: z.string(), range: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/rules/set_allowed',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/rules',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/rules',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', GarbageCollectionRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/gc/rules',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_commits',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_commits/async',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/prepare_commits/status',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('query', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_uncommited',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', PrepareGCUncommittedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branch_protection/set_allowed',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branch_protection',
    sValidator('param', z.object({ repository: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branch_protection',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', BranchProtectionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branch_protection',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', z.object({ pattern: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/pulls',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        status: z
          .enum(['open', 'closed', 'all'])
          .default('all')
          .meta({ description: 'filter pull requests by status' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/pulls',
    sValidator('param', z.object({ repository: z.string() })),
    sValidator('json', PullRequestCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/pulls/:pull_request',
    sValidator('param', z.object({ repository: z.string(), pull_request: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repositories/:repository/pulls/:pull_request',
    sValidator('param', z.object({ repository: z.string(), pull_request: z.string() })),
    sValidator('json', PullRequestBasicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/pulls/:pull_request/merge',
    sValidator('param', z.object({ repository: z.string(), pull_request: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
