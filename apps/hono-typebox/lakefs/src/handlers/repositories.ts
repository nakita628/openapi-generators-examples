import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories',
    tbValidator(
      'query',
      Type.Object({
        bare: Type.Optional(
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
      }),
    ),
    tbValidator('json', RepositoryCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/metadata',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', RepositoryMetadataSetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/metadata',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', RepositoryMetadataKeysSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/settings/gc_rules',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/settings/gc_rules',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', GarbageCollectionRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/settings/gc_rules',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/settings/branch_protection',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/settings/branch_protection',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    tbValidator('json', Type.Array(BranchProtectionRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/refs/dump',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/refs/restore',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', RefsRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/dump',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('query', Type.Object({ task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/dump',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/restore',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('query', Type.Object({ task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/restore',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', RefsRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/tags',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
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
    '/repositories/:repository/tags',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', TagCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/tags/:tag',
    tbValidator('param', Type.Object({ repository: Type.String(), tag: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/tags/:tag',
    tbValidator('param', Type.Object({ repository: Type.String(), tag: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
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
    '/repositories/:repository/branches',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        show_hidden: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', BranchCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/commits',
    tbValidator('param', Type.Object({ repository: Type.String(), ref: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        objects: Type.Optional(Type.Array(Type.String())),
        prefixes: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        first_parent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        stop_at: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/commits',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('query', Type.Object({ source_metarange: Type.Optional(Type.String()) })),
    tbValidator('json', CommitCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/commits',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', CommitRecordCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('json', ResetCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/hard_reset',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ref: Type.String(),
        force: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/revert',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('json', RevertCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/cherry-pick',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('json', CherryPickCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    tbValidator(
      'param',
      Type.Object({
        repository: Type.String(),
        sourceRef: Type.String(),
        destinationBranch: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    tbValidator(
      'param',
      Type.Object({
        repository: Type.String(),
        sourceRef: Type.String(),
        destinationBranch: Type.String(),
      }),
    ),
    tbValidator('json', MergeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/diff',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        prefix: Type.Optional(Type.String()),
        delimiter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:leftRef/diff/:rightRef',
    tbValidator(
      'param',
      Type.Object({ repository: Type.String(), leftRef: Type.String(), rightRef: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        prefix: Type.Optional(Type.String()),
        delimiter: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([Type.Literal('two_dot'), Type.Literal('three_dot')], {
            default: 'three_dot',
          }),
        ),
        include_right_stats: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/commits/:commitId',
    tbValidator('param', Type.Object({ repository: Type.String(), commitId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects',
    tbValidator('param', Type.Object({ repository: Type.String(), ref: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        presign: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        range: Type.Optional(Type.String({ pattern: '^bytes=((\\d*-\\d*,? ?)+)$' })),
        'if-none-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/repositories/:repository/refs/:ref/objects',
    tbValidator('param', Type.Object({ repository: Type.String(), ref: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ range: Type.Optional(Type.String({ pattern: '^bytes=((\\d*-\\d*,? ?)+)$' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/staging/pmpu',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        parts: Type.Optional(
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
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    tbValidator(
      'param',
      Type.Object({ repository: Type.String(), branch: Type.String(), uploadId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator('json', CompletePresignMultipartUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    tbValidator(
      'param',
      Type.Object({ repository: Type.String(), branch: Type.String(), uploadId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator('json', AbortPresignMultipartUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber',
    tbValidator(
      'param',
      Type.Object({
        repository: Type.String(),
        branch: Type.String(),
        uploadId: Type.String(),
        partNumber: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 10000,
            () => 'must be <= 10000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator('json', UploadPartFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber/copy',
    tbValidator(
      'param',
      Type.Object({
        repository: Type.String(),
        branch: Type.String(),
        uploadId: Type.String(),
        partNumber: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 10000,
            () => 'must be <= 10000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator('json', UploadPartCopyFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/staging/backing',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        presign: Type.Optional(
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
  .put(
    '/repositories/:repository/branches/:branch/staging/backing',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'if-none-match': Type.Optional(Type.String()),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', StagingMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/import',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('query', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/import',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('json', ImportCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/import',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('query', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/objects/stage_allowed',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/objects',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator('json', ObjectStageCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        storageClass: Type.Optional(Type.String()),
        force: Type.Optional(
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
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'if-none-match': Type.Optional(Type.String()),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        content: Type.Optional(
          Type.String({
            description: 'Only a single file per upload which must be named "content".',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/objects',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        force: Type.Optional(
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
        no_tombstone: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/delete',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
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
        no_tombstone: Type.Optional(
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
      }),
    ),
    tbValidator('json', PathListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/copy',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('query', Type.Object({ dest_path: Type.String() })),
    tbValidator('json', ObjectCopyCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/stat',
    tbValidator('param', Type.Object({ repository: Type.String(), ref: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        user_metadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        presign: Type.Optional(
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
  .put(
    '/repositories/:repository/branches/:branch/objects/stat/user_metadata',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator('json', UpdateObjectUserMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/underlyingProperties',
    tbValidator('param', Type.Object({ repository: Type.String(), ref: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/ls',
    tbValidator('param', Type.Object({ repository: Type.String(), ref: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        user_metadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        presign: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        delimiter: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/refs/:branch/symlink',
    tbValidator('param', Type.Object({ repository: Type.String(), branch: Type.String() })),
    tbValidator('query', Type.Object({ location: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        branch: Type.Optional(Type.String()),
        commit: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id',
    tbValidator('param', Type.Object({ repository: Type.String(), run_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks',
    tbValidator('param', Type.Object({ repository: Type.String(), run_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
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
    '/repositories/:repository/actions/runs/:run_id/hooks/:hook_run_id/output',
    tbValidator(
      'param',
      Type.Object({ repository: Type.String(), run_id: Type.String(), hook_run_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/object/:type/:object_id',
    tbValidator(
      'param',
      Type.Object({
        repository: Type.String(),
        object_id: Type.String(),
        type: Type.Union([Type.Literal('range'), Type.Literal('meta_range')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        presign: Type.Optional(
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
    '/repositories/:repository/metadata/meta_range/:meta_range',
    tbValidator('param', Type.Object({ repository: Type.String(), meta_range: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/range/:range',
    tbValidator('param', Type.Object({ repository: Type.String(), range: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/rules/set_allowed',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/rules',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/rules',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', GarbageCollectionRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/gc/rules',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_commits',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_commits/async',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/prepare_commits/status',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('query', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_uncommited',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', PrepareGCUncommittedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branch_protection/set_allowed',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branch_protection',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branch_protection',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', BranchProtectionRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branch_protection',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', Type.Object({ pattern: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/pulls',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('all')], {
            description: 'filter pull requests by status',
            default: 'all',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/pulls',
    tbValidator('param', Type.Object({ repository: Type.String() })),
    tbValidator('json', PullRequestCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/pulls/:pull_request',
    tbValidator('param', Type.Object({ repository: Type.String(), pull_request: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repositories/:repository/pulls/:pull_request',
    tbValidator('param', Type.Object({ repository: Type.String(), pull_request: Type.String() })),
    tbValidator('json', PullRequestBasicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/pulls/:pull_request/merge',
    tbValidator('param', Type.Object({ repository: Type.String(), pull_request: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
