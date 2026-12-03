import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories',
    sValidator(
      'query',
      v.object({
        bare: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', RepositoryCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator(
      'query',
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/metadata',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', RepositoryMetadataSetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/metadata',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', RepositoryMetadataKeysSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/settings/gc_rules',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/settings/gc_rules',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', GarbageCollectionRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/settings/gc_rules',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/settings/branch_protection',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/settings/branch_protection',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-match': v.string() }))),
    sValidator('json', v.array(BranchProtectionRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/refs/dump',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/refs/restore',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', RefsRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/dump',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('query', v.object({ task_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/dump',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/restore',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('query', v.object({ task_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/restore',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', RefsRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/tags',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/tags',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', TagCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/tags/:tag',
    sValidator('param', v.object({ repository: v.string(), tag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/tags/:tag',
    sValidator('param', v.object({ repository: v.string(), tag: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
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
    '/repositories/:repository/branches',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        show_hidden: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('When set - list all branches including hidden branches. *EXPERIMENTAL*'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', BranchCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/commits',
    sValidator('param', v.object({ repository: v.string(), ref: v.string() })),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        objects: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        prefixes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first_parent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        stop_at: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/commits',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('query', v.partial(v.object({ source_metarange: v.string() }))),
    sValidator('json', CommitCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/commits',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', CommitRecordCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('json', ResetCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator(
      'query',
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/hard_reset',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator(
      'query',
      v.object({
        ref: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/revert',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('json', RevertCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/cherry-pick',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('json', CherryPickCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    sValidator(
      'param',
      v.object({ repository: v.string(), sourceRef: v.string(), destinationBranch: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    sValidator(
      'param',
      v.object({ repository: v.string(), sourceRef: v.string(), destinationBranch: v.string() }),
    ),
    sValidator('json', MergeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/diff',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        prefix: v.optional(v.string()),
        delimiter: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:leftRef/diff/:rightRef',
    sValidator(
      'param',
      v.object({ repository: v.string(), leftRef: v.string(), rightRef: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        prefix: v.optional(v.string()),
        delimiter: v.optional(v.string()),
        type: v.optional(v.picklist(['two_dot', 'three_dot']), 'three_dot'),
        include_right_stats: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/commits/:commitId',
    sValidator('param', v.object({ repository: v.string(), commitId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects',
    sValidator('param', v.object({ repository: v.string(), ref: v.string() })),
    sValidator(
      'query',
      v.object({
        path: v.string(),
        presign: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          range: v.pipe(v.string(), v.regex(/^bytes=((\d*-\d*,? ?)+)$/)),
          'if-none-match': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/repositories/:repository/refs/:ref/objects',
    sValidator('param', v.object({ repository: v.string(), ref: v.string() })),
    sValidator('query', v.object({ path: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ range: v.pipe(v.string(), v.regex(/^bytes=((\d*-\d*,? ?)+)$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/staging/pmpu',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator(
      'query',
      v.object({
        path: v.string(),
        parts: v.optional(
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
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    sValidator(
      'param',
      v.object({ repository: v.string(), branch: v.string(), uploadId: v.string() }),
    ),
    sValidator('query', v.object({ path: v.string() })),
    sValidator('json', CompletePresignMultipartUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    sValidator(
      'param',
      v.object({ repository: v.string(), branch: v.string(), uploadId: v.string() }),
    ),
    sValidator('query', v.object({ path: v.string() })),
    sValidator('json', AbortPresignMultipartUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber',
    sValidator(
      'param',
      v.object({
        repository: v.string(),
        branch: v.string(),
        uploadId: v.string(),
        partNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
      }),
    ),
    sValidator('query', v.object({ path: v.string() })),
    sValidator('json', UploadPartFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber/copy',
    sValidator(
      'param',
      v.object({
        repository: v.string(),
        branch: v.string(),
        uploadId: v.string(),
        partNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
      }),
    ),
    sValidator('query', v.object({ path: v.string() })),
    sValidator('json', UploadPartCopyFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/staging/backing',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator(
      'query',
      v.object({
        path: v.string(),
        presign: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/backing',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('query', v.object({ path: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'if-none-match': v.string(), 'if-match': v.string() })),
    ),
    sValidator('json', StagingMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/import',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('query', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/import',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('json', ImportCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/import',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('query', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/objects/stage_allowed',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('query', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/objects',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('query', v.object({ path: v.string() })),
    sValidator('json', ObjectStageCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator(
      'query',
      v.object({
        path: v.string(),
        storageClass: v.optional(v.string()),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'if-none-match': v.string(), 'if-match': v.string() })),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          content: v.pipe(
            v.file(),
            v.description('Only a single file per upload which must be named "content".'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/objects',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator(
      'query',
      v.object({
        path: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        no_tombstone: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/delete',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator(
      'query',
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        no_tombstone: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', PathListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/copy',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('query', v.object({ dest_path: v.string() })),
    sValidator('json', ObjectCopyCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/stat',
    sValidator('param', v.object({ repository: v.string(), ref: v.string() })),
    sValidator(
      'query',
      v.object({
        path: v.string(),
        user_metadata: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        presign: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/objects/stat/user_metadata',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('query', v.object({ path: v.string() })),
    sValidator('json', UpdateObjectUserMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/underlyingProperties',
    sValidator('param', v.object({ repository: v.string(), ref: v.string() })),
    sValidator('query', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/ls',
    sValidator('param', v.object({ repository: v.string(), ref: v.string() })),
    sValidator(
      'query',
      v.object({
        user_metadata: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        presign: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        delimiter: v.optional(v.string()),
        prefix: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/refs/:branch/symlink',
    sValidator('param', v.object({ repository: v.string(), branch: v.string() })),
    sValidator('query', v.partial(v.object({ location: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        branch: v.optional(v.string()),
        commit: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id',
    sValidator('param', v.object({ repository: v.string(), run_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks',
    sValidator('param', v.object({ repository: v.string(), run_id: v.string() })),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks/:hook_run_id/output',
    sValidator(
      'param',
      v.object({ repository: v.string(), run_id: v.string(), hook_run_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/object/:type/:object_id',
    sValidator(
      'param',
      v.object({
        repository: v.string(),
        object_id: v.string(),
        type: v.picklist(['range', 'meta_range']),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          presign: v.pipe(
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
    '/repositories/:repository/metadata/meta_range/:meta_range',
    sValidator('param', v.object({ repository: v.string(), meta_range: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/range/:range',
    sValidator('param', v.object({ repository: v.string(), range: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/rules/set_allowed',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/rules',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/rules',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', GarbageCollectionRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/gc/rules',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_commits',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_commits/async',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/prepare_commits/status',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('query', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_uncommited',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', PrepareGCUncommittedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branch_protection/set_allowed',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branch_protection',
    sValidator('param', v.object({ repository: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branch_protection',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', BranchProtectionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branch_protection',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', v.object({ pattern: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/pulls',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        status: v.pipe(
          v.optional(v.picklist(['open', 'closed', 'all']), 'all'),
          v.description('filter pull requests by status'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/pulls',
    sValidator('param', v.object({ repository: v.string() })),
    sValidator('json', PullRequestCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/pulls/:pull_request',
    sValidator('param', v.object({ repository: v.string(), pull_request: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repositories/:repository/pulls/:pull_request',
    sValidator('param', v.object({ repository: v.string(), pull_request: v.string() })),
    sValidator('json', PullRequestBasicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/pulls/:pull_request/merge',
    sValidator('param', v.object({ repository: v.string(), pull_request: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
