import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionRunListSchema,
  ActionRunSchema,
  BranchProtectionRuleSchema,
  CommitCreationSchema,
  CommitListSchema,
  CommitOverridesSchema,
  CommitSchema,
  DiffListSchema,
  FindMergeBaseResultSchema,
  GarbageCollectionPrepareResponseSchema,
  GarbageCollectionRuleSchema,
  GarbageCollectionRulesSchema,
  HookRunListSchema,
  ImportCreationResponseSchema,
  ImportLocationSchema,
  ImportStatusSchema,
  MergeResultSchema,
  ObjectErrorListSchema,
  ObjectStatsListSchema,
  ObjectStatsSchema,
  ObjectUserMetadataSchema,
  PrepareGCUncommittedResponseSchema,
  PrepareGarbageCollectionCommitsStatusSchema,
  PresignMultipartUploadSchema,
  PullRequestCreationResponseSchema,
  PullRequestSchema,
  PullRequestsListSchema,
  RefListSchema,
  RefSchema,
  RefsDumpSchema,
  RepositoryDumpStatusSchema,
  RepositoryListSchema,
  RepositoryMetadataSchema,
  RepositoryRestoreStatusSchema,
  RepositorySchema,
  StagingLocationSchema,
  StorageURISchema,
  TaskCreationSchema,
  TaskInfoSchema,
  UnderlyingObjectPropertiesSchema,
  UploadPartCopyFromSchema,
  UploadPartSchema,
  UploadToSchema,
} from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  getRepositories: t.procedure
    .input(
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
        'search?': 'string',
      }),
    )
    .output(RepositoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositories: t.procedure
    .input(
      type({
        'bare?': 'boolean',
        name: type('string').and(/^[a-z0-9][a-z0-9-]{2,62}$/),
        'storage_id?': type('string').describe(
          'Unique identifier of the underlying data store. *EXPERIMENTAL*',
        ),
        storage_namespace: type('string')
          .and(/^(s3|gs|https?|mem|local|transient):\/\/.*$/)
          .describe(
            'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
          ),
        'default_branch?': 'string',
        'sample_data?': 'boolean',
        'read_only?': 'boolean',
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepository: t.procedure
    .input(type({ repository: 'string' }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepository: t.procedure
    .input(type({ repository: 'string', 'force?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadata: t.procedure
    .input(type({ repository: 'string' }))
    .output(RepositoryMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryMetadata: t.procedure
    .input(type({ repository: 'string', metadata: type({ '[string]': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryMetadata: t.procedure
    .input(
      type({ repository: 'string', keys: type(type('string').describe('metadata key')).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositorySettingsGcRules: t.procedure
    .input(type({ repository: 'string' }))
    .output(GarbageCollectionRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositorySettingsGcRules: t.procedure
    .input(
      type({
        repository: 'string',
        default_retention_days: 'number.integer',
        branches: type(GarbageCollectionRuleSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositorySettingsGcRules: t.procedure
    .input(type({ repository: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositorySettingsBranchProtection: t.procedure
    .input(type({ repository: 'string' }))
    .output(type(BranchProtectionRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositorySettingsBranchProtection: t.procedure
    .input(type({ repository: 'string', body: type(BranchProtectionRuleSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryRefsDump: t.procedure
    .input(type({ repository: 'string' }))
    .output(RefsDumpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryRefsRestore: t.procedure
    .input(
      type({
        repository: 'string',
        commits_meta_range_id: 'string',
        tags_meta_range_id: 'string',
        branches_meta_range_id: 'string',
        'force?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryDump: t.procedure
    .input(type({ repository: 'string', task_id: 'string' }))
    .output(RepositoryDumpStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryDump: t.procedure
    .input(type({ repository: 'string' }))
    .output(TaskInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRestore: t.procedure
    .input(type({ repository: 'string', task_id: 'string' }))
    .output(RepositoryRestoreStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRestore: t.procedure
    .input(
      type({
        repository: 'string',
        commits_meta_range_id: 'string',
        tags_meta_range_id: 'string',
        branches_meta_range_id: 'string',
        'force?': 'boolean',
      }),
    )
    .output(TaskInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryTags: t.procedure
    .input(
      type({
        repository: 'string',
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
      }),
    )
    .output(RefListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryTags: t.procedure
    .input(
      type({
        repository: 'string',
        id: type('string').describe('ID of tag to create'),
        ref: type('string').describe('the commit to tag'),
        'force?': 'boolean',
      }),
    )
    .output(RefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryTagsTag: t.procedure
    .input(type({ repository: 'string', tag: 'string' }))
    .output(RefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryTagsTag: t.procedure
    .input(type({ repository: 'string', tag: 'string', 'force?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranches: t.procedure
    .input(
      type({
        repository: 'string',
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
        'show_hidden?': type('boolean').describe(
          'When set - list all branches including hidden branches. *EXPERIMENTAL*',
        ),
      }),
    )
    .output(RefListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranches: t.procedure
    .input(
      type({
        repository: 'string',
        name: 'string',
        source: 'string',
        'force?': 'boolean',
        'hidden?': type('boolean').describe(
          'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefCommits: t.procedure
    .input(
      type({
        repository: 'string',
        ref: 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
        'objects?': 'string[]',
        'prefixes?': 'string[]',
        'limit?': 'boolean',
        'first_parent?': 'boolean',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'stop_at?': 'string',
      }),
    )
    .output(CommitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchCommits: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        'source_metarange?': 'string',
        message: 'string',
        'metadata?': type({ '[string]': 'string' }),
        'date?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('set date to override creation date in the commit (Unix Epoch in seconds)'),
        'allow_empty?': type('boolean').describe('sets whether a commit can contain no changes'),
        'force?': 'boolean',
      }),
    )
    .output(CommitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryCommits: t.procedure
    .input(
      type({
        repository: 'string',
        commit_id: type('string').describe('id of the commit record'),
        version: type('number.integer >= 0 & number.integer <= 1').describe(
          'version of the commit record',
        ),
        committer: type('string').describe('committer of the commit record'),
        message: type('string').describe('message of the commit record'),
        metarange_id: type('string').describe('metarange_id of the commit record'),
        creation_date: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix Epoch in seconds'),
        parents: type('string[]').describe('parents of the commit record'),
        'metadata?': type({ '[string]': 'string' }).describe('metadata of the commit record'),
        generation: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('generation of the commit record'),
        'force?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranch: t.procedure
    .input(type({ repository: 'string', branch: 'string' }))
    .output(RefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranch: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        type: type("'object' | 'common_prefix' | 'reset'").describe(
          'What to reset according to path.',
        ),
        'path?': 'string',
        'force?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranch: t.procedure
    .input(type({ repository: 'string', branch: 'string', 'force?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchHardReset: t.procedure
    .input(type({ repository: 'string', branch: 'string', ref: 'string', 'force?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchRevert: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        ref: type('string').describe('the commit to revert, given by a ref'),
        'commit_overrides?': CommitOverridesSchema,
        parent_number: type('number.integer').describe(
          'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
        ),
        'force?': 'boolean',
        'allow_empty?': type('boolean').describe('allow empty commit (revert without changes)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchCherryPick: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        ref: type('string').describe('the commit to cherry-pick, given by a ref'),
        'parent_number?': type('number.integer').describe(
          'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
        ),
        'commit_overrides?': CommitOverridesSchema,
        'force?': 'boolean',
      }),
    )
    .output(CommitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsSourceRefMergeDestinationBranch: t.procedure
    .input(type({ repository: 'string', sourceRef: 'string', destinationBranch: 'string' }))
    .output(FindMergeBaseResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRefsSourceRefMergeDestinationBranch: t.procedure
    .input(
      type({
        repository: 'string',
        sourceRef: 'string',
        destinationBranch: 'string',
        'message?': 'string',
        'metadata?': type({ '[string]': 'string' }),
        'strategy?': type('string').describe(
          "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
        ),
        'force?': type('boolean').describe(
          'Allow merge into a read-only branch or into a branch with the same content',
        ),
        'allow_empty?': type('boolean').describe(
          'Allow merge when the branches have the same content',
        ),
        'squash_merge?': type('boolean').describe(
          "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
        ),
      }),
    )
    .output(MergeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchDiff: t.procedure
    .input(
      type({
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
        'prefix?': 'string',
        'delimiter?': 'string',
        repository: 'string',
        branch: 'string',
      }),
    )
    .output(DiffListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsLeftRefDiffRightRef: t.procedure
    .input(
      type({
        repository: 'string',
        leftRef: 'string',
        rightRef: 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
        'prefix?': 'string',
        'delimiter?': 'string',
        'type?': "'two_dot' | 'three_dot'",
        'include_right_stats?': 'boolean',
      }),
    )
    .output(DiffListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryCommitsCommitId: t.procedure
    .input(type({ repository: 'string', commitId: 'string' }))
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjects: t.procedure
    .input(type({ repository: 'string', ref: 'string', path: 'string', 'presign?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headRepositoriesRepositoryRefsRefObjects: t.procedure
    .input(type({ repository: 'string', ref: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchStagingPmpu: t.procedure
    .input(
      type({ repository: 'string', branch: 'string', path: 'string', 'parts?': 'number.integer' }),
    )
    .output(PresignMultipartUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadId: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        uploadId: 'string',
        path: 'string',
        physical_address: 'string',
        parts: type(UploadPartSchema)
          .array()
          .describe('List of uploaded parts, should be ordered by ascending part number'),
        'user_metadata?': type({ '[string]': 'string' }),
        'content_type?': type('string').describe('Object media type'),
      }),
    )
    .output(ObjectStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        uploadId: 'string',
        path: 'string',
        physical_address: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        uploadId: 'string',
        path: 'string',
        partNumber: 'number.integer >= 1 & number.integer <= 10000',
        physical_address: type('string').describe(
          'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
        ),
      }),
    )
    .output(UploadToSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        uploadId: 'string',
        path: 'string',
        partNumber: 'number.integer >= 1 & number.integer <= 10000',
        body: UploadPartCopyFromSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchStagingBacking: t.procedure
    .input(type({ repository: 'string', branch: 'string', path: 'string', 'presign?': 'boolean' }))
    .output(StagingLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingBacking: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        path: 'string',
        staging: StagingLocationSchema,
        checksum: type('string').describe(
          'unique identifier of object content on backing store (typically ETag)',
        ),
        size_bytes: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'user_metadata?': type({ '[string]': 'string' }),
        'content_type?': type('string').describe('Object media type'),
        'mtime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix Epoch in seconds.  May be ignored by server.'),
        'force?': 'boolean',
      }),
    )
    .output(ObjectStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchImport: t.procedure
    .input(type({ repository: 'string', branch: 'string', id: 'string' }))
    .output(ImportStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchImport: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        paths: type(ImportLocationSchema).array(),
        commit: CommitCreationSchema,
        'force?': 'boolean',
      }),
    )
    .output(ImportCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchImport: t.procedure
    .input(type({ repository: 'string', branch: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchObjectsStageAllowed: t.procedure
    .input(type({ repository: 'string', branch: 'string', path: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchObjects: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        path: 'string',
        physical_address: 'string',
        checksum: 'string',
        size_bytes: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'mtime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix Epoch in seconds'),
        'metadata?': ObjectUserMetadataSchema,
        'content_type?': type('string').describe('Object media type'),
        'force?': 'boolean',
      }),
    )
    .output(ObjectStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjects: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        path: 'string',
        'storageClass?': 'string',
        'force?': 'boolean',
      }),
    )
    .output(ObjectStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchObjects: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        path: 'string',
        'force?': 'boolean',
        'no_tombstone?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjectsDelete: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        'force?': 'boolean',
        'no_tombstone?': 'boolean',
        paths: type(type('string').describe('Object path')).array(),
      }),
    )
    .output(ObjectErrorListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjectsCopy: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        dest_path: 'string',
        src_path: type('string').describe('path of the copied object relative to the ref'),
        'src_ref?': type('string').describe(
          'a reference, if empty uses the provided branch as ref',
        ),
        'force?': 'boolean',
        'shallow?': type('boolean').describe(
          'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
        ),
      }),
    )
    .output(ObjectStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsStat: t.procedure
    .input(
      type({
        repository: 'string',
        ref: 'string',
        path: 'string',
        'user_metadata?': 'boolean',
        'presign?': 'boolean',
      }),
    )
    .output(ObjectStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata: t.procedure
    .input(
      type({
        repository: 'string',
        branch: 'string',
        path: 'string',
        set: ObjectUserMetadataSchema.describe('Set this object user metadata'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsUnderlyingProperties: t.procedure
    .input(type({ repository: 'string', ref: 'string', path: 'string' }))
    .output(UnderlyingObjectPropertiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsLs: t.procedure
    .input(
      type({
        repository: 'string',
        ref: 'string',
        'user_metadata?': 'boolean',
        'presign?': 'boolean',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
        'delimiter?': 'string',
        'prefix?': 'string',
      }),
    )
    .output(ObjectStatsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRefsBranchSymlink: t.procedure
    .input(type({ repository: 'string', branch: 'string', 'location?': 'string' }))
    .output(StorageURISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRuns: t.procedure
    .input(
      type({
        repository: 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
        'branch?': 'string',
        'commit?': 'string',
      }),
    )
    .output(ActionRunListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunId: t.procedure
    .input(type({ repository: 'string', run_id: 'string' }))
    .output(ActionRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunIdHooks: t.procedure
    .input(
      type({
        repository: 'string',
        run_id: 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
      }),
    )
    .output(HookRunListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput: t.procedure
    .input(type({ repository: 'string', run_id: 'string', hook_run_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataObjectTypeObjectId: t.procedure
    .input(
      type({
        repository: 'string',
        object_id: 'string',
        type: "'range' | 'meta_range'",
        'presign?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataMetaRangeMetaRange: t.procedure
    .input(type({ repository: 'string', meta_range: 'string' }))
    .output(StorageURISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataRangeRange: t.procedure
    .input(type({ repository: 'string', range: 'string' }))
    .output(StorageURISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcRulesSetAllowed: t.procedure
    .input(type({ repository: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcRules: t.procedure
    .input(type({ repository: 'string' }))
    .output(GarbageCollectionRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcRules: t.procedure
    .input(
      type({
        repository: 'string',
        default_retention_days: 'number.integer',
        branches: type(GarbageCollectionRuleSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryGcRules: t.procedure
    .input(type({ repository: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareCommits: t.procedure
    .input(type({ repository: 'string' }))
    .output(GarbageCollectionPrepareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareCommitsAsync: t.procedure
    .input(type({ repository: 'string' }))
    .output(TaskCreationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcPrepareCommitsStatus: t.procedure
    .input(type({ repository: 'string', id: 'string' }))
    .output(PrepareGarbageCollectionCommitsStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareUncommited: t.procedure
    .input(type({ repository: 'string', 'continuation_token?': 'string' }))
    .output(PrepareGCUncommittedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchProtectionSetAllowed: t.procedure
    .input(type({ repository: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchProtection: t.procedure
    .input(type({ repository: 'string' }))
    .output(type(BranchProtectionRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchProtection: t.procedure
    .input(
      type({
        repository: 'string',
        pattern: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('fnmatch pattern for the branch name, supporting * and ? wildcards'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchProtection: t.procedure
    .input(type({ repository: 'string', pattern: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryPulls: t.procedure
    .input(
      type({
        repository: 'string',
        'prefix?': 'string',
        'after?': 'string',
        'amount?': 'number.integer >= -1 & number.integer <= 1000',
        'status?': type("'open' | 'closed' | 'all'").describe('filter pull requests by status'),
      }),
    )
    .output(PullRequestsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryPulls: t.procedure
    .input(
      type({
        repository: 'string',
        title: 'string',
        'description?': 'string',
        source_branch: 'string',
        destination_branch: 'string',
      }),
    )
    .output(PullRequestCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryPullsPullRequest: t.procedure
    .input(type({ repository: 'string', pull_request: 'string' }))
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRepositoriesRepositoryPullsPullRequest: t.procedure
    .input(
      type({
        repository: 'string',
        pull_request: 'string',
        'status?': "'open' | 'closed' | 'merged'",
        'title?': 'string',
        'description?': type('string').describe('Absent when listing pull requests.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryPullsPullRequestMerge: t.procedure
    .input(type({ repository: 'string', pull_request: 'string' }))
    .output(MergeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
