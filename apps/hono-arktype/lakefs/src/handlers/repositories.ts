import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories',
    sValidator(
      'query',
      type({
        'bare?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', RepositoryCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/repositories/:repository', sValidator('param', type({ repository: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/repositories/:repository',
    sValidator('param', type({ repository: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/metadata',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', RepositoryMetadataSetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/metadata',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', RepositoryMetadataKeysSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/settings/gc_rules',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/settings/gc_rules',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', GarbageCollectionRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/settings/gc_rules',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/settings/branch_protection',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/settings/branch_protection',
    sValidator('param', type({ repository: 'string' })),
    sValidator('header', type({ 'if-match?': 'string' })),
    sValidator('json', type(BranchProtectionRuleSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/refs/dump',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/refs/restore',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', RefsRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/dump',
    sValidator('param', type({ repository: 'string' })),
    sValidator('query', type({ task_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/dump',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/restore',
    sValidator('param', type({ repository: 'string' })),
    sValidator('query', type({ task_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/restore',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', RefsRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/tags',
    sValidator('param', type({ repository: 'string' })),
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/tags',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', TagCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/tags/:tag',
    sValidator('param', type({ repository: 'string', tag: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/tags/:tag',
    sValidator('param', type({ repository: 'string', tag: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches',
    sValidator('param', type({ repository: 'string' })),
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'show_hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('When set - list all branches including hidden branches. *EXPERIMENTAL*'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', BranchCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/commits',
    sValidator('param', type({ repository: 'string', ref: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'objects?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'prefixes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'stop_at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/commits',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('query', type({ 'source_metarange?': 'string' })),
    sValidator('json', CommitCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/commits',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', CommitRecordCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('json', ResetCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/hard_reset',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator(
      'query',
      type({
        ref: 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/revert',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('json', RevertCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/cherry-pick',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('json', CherryPickCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    sValidator(
      'param',
      type({ repository: 'string', sourceRef: 'string', destinationBranch: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    sValidator(
      'param',
      type({ repository: 'string', sourceRef: 'string', destinationBranch: 'string' }),
    ),
    sValidator('json', MergeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/diff',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'prefix?': 'string',
        'delimiter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:leftRef/diff/:rightRef',
    sValidator('param', type({ repository: 'string', leftRef: 'string', rightRef: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'prefix?': 'string',
        'delimiter?': 'string',
        'type?': "'two_dot' | 'three_dot'",
        'include_right_stats?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/commits/:commitId',
    sValidator('param', type({ repository: 'string', commitId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects',
    sValidator('param', type({ repository: 'string', ref: 'string' })),
    sValidator(
      'query',
      type({
        path: 'string',
        'presign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'range?': type('string').and(/^bytes=((\d*-\d*,? ?)+)$/),
        'if-none-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/repositories/:repository/refs/:ref/objects',
    sValidator('param', type({ repository: 'string', ref: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('header', type({ 'range?': type('string').and(/^bytes=((\d*-\d*,? ?)+)$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/staging/pmpu',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator(
      'query',
      type({
        path: 'string',
        'parts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    sValidator('param', type({ repository: 'string', branch: 'string', uploadId: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('json', CompletePresignMultipartUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    sValidator('param', type({ repository: 'string', branch: 'string', uploadId: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('json', AbortPresignMultipartUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber',
    sValidator(
      'param',
      type({
        repository: 'string',
        branch: 'string',
        uploadId: 'string',
        partNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
      }),
    ),
    sValidator('query', type({ path: 'string' })),
    sValidator('json', UploadPartFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber/copy',
    sValidator(
      'param',
      type({
        repository: 'string',
        branch: 'string',
        uploadId: 'string',
        partNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
      }),
    ),
    sValidator('query', type({ path: 'string' })),
    sValidator('json', UploadPartCopyFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/staging/backing',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator(
      'query',
      type({
        path: 'string',
        'presign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/backing',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string', 'if-match?': 'string' })),
    sValidator('json', StagingMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/import',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('query', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/import',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('json', ImportCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/import',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('query', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/objects/stage_allowed',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/objects',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('json', ObjectStageCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator(
      'query',
      type({
        path: 'string',
        'storageClass?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string', 'if-match?': 'string' })),
    sValidator(
      'form',
      type({
        'content?': type('File').describe(
          'Only a single file per upload which must be named "content".',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/objects',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator(
      'query',
      type({
        path: 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'no_tombstone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/delete',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'no_tombstone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', PathListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/copy',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('query', type({ dest_path: 'string' })),
    sValidator('json', ObjectCopyCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/stat',
    sValidator('param', type({ repository: 'string', ref: 'string' })),
    sValidator(
      'query',
      type({
        path: 'string',
        'user_metadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'presign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/objects/stat/user_metadata',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('json', UpdateObjectUserMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/underlyingProperties',
    sValidator('param', type({ repository: 'string', ref: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/ls',
    sValidator('param', type({ repository: 'string', ref: 'string' })),
    sValidator(
      'query',
      type({
        'user_metadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'presign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'delimiter?': 'string',
        'prefix?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/refs/:branch/symlink',
    sValidator('param', type({ repository: 'string', branch: 'string' })),
    sValidator('query', type({ 'location?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs',
    sValidator('param', type({ repository: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'branch?': 'string',
        'commit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id',
    sValidator('param', type({ repository: 'string', run_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks',
    sValidator('param', type({ repository: 'string', run_id: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks/:hook_run_id/output',
    sValidator('param', type({ repository: 'string', run_id: 'string', hook_run_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/object/:type/:object_id',
    sValidator(
      'param',
      type({ repository: 'string', object_id: 'string', type: "'range' | 'meta_range'" }),
    ),
    sValidator(
      'query',
      type({
        'presign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/meta_range/:meta_range',
    sValidator('param', type({ repository: 'string', meta_range: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/range/:range',
    sValidator('param', type({ repository: 'string', range: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/rules/set_allowed',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/rules',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/rules',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', GarbageCollectionRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/gc/rules',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_commits',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_commits/async',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/prepare_commits/status',
    sValidator('param', type({ repository: 'string' })),
    sValidator('query', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_uncommited',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', PrepareGCUncommittedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branch_protection/set_allowed',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branch_protection',
    sValidator('param', type({ repository: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branch_protection',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', BranchProtectionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branch_protection',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', type({ pattern: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/pulls',
    sValidator('param', type({ repository: 'string' })),
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'status?': type("'open' | 'closed' | 'all'").describe('filter pull requests by status'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/pulls',
    sValidator('param', type({ repository: 'string' })),
    sValidator('json', PullRequestCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/pulls/:pull_request',
    sValidator('param', type({ repository: 'string', pull_request: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repositories/:repository/pulls/:pull_request',
    sValidator('param', type({ repository: 'string', pull_request: 'string' })),
    sValidator('json', PullRequestBasicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/pulls/:pull_request/merge',
    sValidator('param', type({ repository: 'string', pull_request: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
