import { Elysia, t } from 'elysia'
import {
  AbortPresignMultipartUploadSchema,
  ActionRunSchema,
  ActionRunListSchema,
  BranchCreationSchema,
  BranchProtectionRuleSchema,
  CherryPickCreationSchema,
  CommitSchema,
  CommitCreationSchema,
  CommitListSchema,
  CommitOverridesSchema,
  CommitRecordCreationSchema,
  CompletePresignMultipartUploadSchema,
  CopyPartSourceSchema,
  DiffSchema,
  DiffListSchema,
  DiffObjectStatSchema,
  ErrorSchema,
  FindMergeBaseResultSchema,
  GarbageCollectionPrepareResponseSchema,
  GarbageCollectionRuleSchema,
  GarbageCollectionRulesSchema,
  HookRunSchema,
  HookRunListSchema,
  ImportCreationSchema,
  ImportCreationResponseSchema,
  ImportLocationSchema,
  ImportStatusSchema,
  MergeSchema,
  MergeResultSchema,
  ObjectCopyCreationSchema,
  ObjectErrorSchema,
  ObjectErrorListSchema,
  ObjectStageCreationSchema,
  ObjectStatsSchema,
  ObjectStatsListSchema,
  ObjectUserMetadataSchema,
  PaginationSchema,
  PathListSchema,
  PrepareGCUncommittedRequestSchema,
  PrepareGCUncommittedResponseSchema,
  PrepareGarbageCollectionCommitsStatusSchema,
  PresignMultipartUploadSchema,
  PullRequestSchema,
  PullRequestBasicSchema,
  PullRequestCreationSchema,
  PullRequestCreationResponseSchema,
  PullRequestsListSchema,
  RefSchema,
  RefListSchema,
  RefsDumpSchema,
  RefsRestoreSchema,
  RepositorySchema,
  RepositoryCreationSchema,
  RepositoryDumpStatusSchema,
  RepositoryListSchema,
  RepositoryMetadataSchema,
  RepositoryMetadataKeysSchema,
  RepositoryMetadataSetSchema,
  RepositoryRestoreStatusSchema,
  ResetCreationSchema,
  RevertCreationSchema,
  StagingLocationSchema,
  StagingMetadataSchema,
  StorageURISchema,
  TagCreationSchema,
  TaskCreationSchema,
  TaskInfoSchema,
  UnderlyingObjectPropertiesSchema,
  UpdateObjectUserMetadataSchema,
  UploadPartSchema,
  UploadPartCopyFromSchema,
  UploadPartFromSchema,
  UploadToSchema,
} from '../../components/schemas'
import { RepositoriesModel } from './model'

export const repositories = new Elysia()
  .model({
    AbortPresignMultipartUpload: AbortPresignMultipartUploadSchema,
    ActionRun: ActionRunSchema,
    ActionRunList: ActionRunListSchema,
    BranchCreation: BranchCreationSchema,
    BranchProtectionRule: BranchProtectionRuleSchema,
    CherryPickCreation: CherryPickCreationSchema,
    Commit: CommitSchema,
    CommitCreation: CommitCreationSchema,
    CommitList: CommitListSchema,
    CommitOverrides: CommitOverridesSchema,
    CommitRecordCreation: CommitRecordCreationSchema,
    CompletePresignMultipartUpload: CompletePresignMultipartUploadSchema,
    CopyPartSource: CopyPartSourceSchema,
    Diff: DiffSchema,
    DiffList: DiffListSchema,
    DiffObjectStat: DiffObjectStatSchema,
    Error: ErrorSchema,
    FindMergeBaseResult: FindMergeBaseResultSchema,
    GarbageCollectionPrepareResponse: GarbageCollectionPrepareResponseSchema,
    GarbageCollectionRule: GarbageCollectionRuleSchema,
    GarbageCollectionRules: GarbageCollectionRulesSchema,
    HookRun: HookRunSchema,
    HookRunList: HookRunListSchema,
    ImportCreation: ImportCreationSchema,
    ImportCreationResponse: ImportCreationResponseSchema,
    ImportLocation: ImportLocationSchema,
    ImportStatus: ImportStatusSchema,
    Merge: MergeSchema,
    MergeResult: MergeResultSchema,
    ObjectCopyCreation: ObjectCopyCreationSchema,
    ObjectError: ObjectErrorSchema,
    ObjectErrorList: ObjectErrorListSchema,
    ObjectStageCreation: ObjectStageCreationSchema,
    ObjectStats: ObjectStatsSchema,
    ObjectStatsList: ObjectStatsListSchema,
    ObjectUserMetadata: ObjectUserMetadataSchema,
    Pagination: PaginationSchema,
    PathList: PathListSchema,
    PrepareGCUncommittedRequest: PrepareGCUncommittedRequestSchema,
    PrepareGCUncommittedResponse: PrepareGCUncommittedResponseSchema,
    PrepareGarbageCollectionCommitsStatus: PrepareGarbageCollectionCommitsStatusSchema,
    PresignMultipartUpload: PresignMultipartUploadSchema,
    PullRequest: PullRequestSchema,
    PullRequestBasic: PullRequestBasicSchema,
    PullRequestCreation: PullRequestCreationSchema,
    PullRequestCreationResponse: PullRequestCreationResponseSchema,
    PullRequestsList: PullRequestsListSchema,
    Ref: RefSchema,
    RefList: RefListSchema,
    RefsDump: RefsDumpSchema,
    RefsRestore: RefsRestoreSchema,
    Repository: RepositorySchema,
    RepositoryCreation: RepositoryCreationSchema,
    RepositoryDumpStatus: RepositoryDumpStatusSchema,
    RepositoryList: RepositoryListSchema,
    RepositoryMetadata: RepositoryMetadataSchema,
    RepositoryMetadataKeys: RepositoryMetadataKeysSchema,
    RepositoryMetadataSet: RepositoryMetadataSetSchema,
    RepositoryRestoreStatus: RepositoryRestoreStatusSchema,
    ResetCreation: ResetCreationSchema,
    RevertCreation: RevertCreationSchema,
    StagingLocation: StagingLocationSchema,
    StagingMetadata: StagingMetadataSchema,
    StorageURI: StorageURISchema,
    TagCreation: TagCreationSchema,
    TaskCreation: TaskCreationSchema,
    TaskInfo: TaskInfoSchema,
    UnderlyingObjectProperties: UnderlyingObjectPropertiesSchema,
    UpdateObjectUserMetadata: UpdateObjectUserMetadataSchema,
    UploadPart: UploadPartSchema,
    UploadPartCopyFrom: UploadPartCopyFromSchema,
    UploadPartFrom: UploadPartFromSchema,
    UploadTo: UploadToSchema,
  })
  .get('/repositories', ({ query }) => { throw new Error('Not implemented') }, {
    query: RepositoriesModel.listRepositoriesQuery,
    response: {
      200: 'RepositoryList',
      400: 'Error',
      401: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['repositories'],
      summary: 'list repositories',
      operationId: 'listRepositories',
    },
  })
  .post('/repositories', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RepositoriesModel.createRepositoryQuery,
    body: 'RepositoryCreation',
    response: {
      201: 'Repository',
      400: 'Error',
      401: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['repositories'],
      summary: 'create repository',
      operationId: 'createRepository',
    },
  })
  .get('/repositories/:repository', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getRepositoryParams,
    response: {
      200: 'Repository',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['repositories'], summary: 'get repository', operationId: 'getRepository' },
  })
  .delete('/repositories/:repository', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.deleteRepositoryParams,
    query: RepositoriesModel.deleteRepositoryQuery,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['repositories'],
      summary: 'delete repository',
      operationId: 'deleteRepository',
    },
  })
  .get('/repositories/:repository/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getRepositoryMetadataParams,
    response: {
      200: 'RepositoryMetadata',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['repositories'],
      summary: 'get repository metadata',
      operationId: 'getRepositoryMetadata',
    },
  })
  .post('/repositories/:repository/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.setRepositoryMetadataParams,
    body: 'RepositoryMetadataSet',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'set repository metadata',
      description:
        'Set repository metadata. This will only add or update the provided keys, and will not remove any existing keys.\n',
      operationId: 'setRepositoryMetadata',
    },
  })
  .delete('/repositories/:repository/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.deleteRepositoryMetadataParams,
    body: 'RepositoryMetadataKeys',
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 429: t.Void(), default: 'Error' },
    detail: {
      tags: ['internal'],
      summary: 'delete repository metadata',
      description: "Delete specified keys from the repository's metadata.\n",
      operationId: 'deleteRepositoryMetadata',
    },
  })
  .get('/repositories/:repository/settings/gc_rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getGCRulesParams,
    response: {
      200: 'GarbageCollectionRules',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['repositories'],
      summary: 'get repository GC rules',
      operationId: 'getGCRules',
    },
  })
  .put('/repositories/:repository/settings/gc_rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.setGCRulesParams,
    body: 'GarbageCollectionRules',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['repositories'], operationId: 'setGCRules' },
  })
  .delete('/repositories/:repository/settings/gc_rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.deleteGCRulesParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['repositories'], operationId: 'deleteGCRules' },
  })
  .get('/repositories/:repository/settings/branch_protection', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getBranchProtectionRulesParams,
    response: {
      200: RepositoriesModel.getBranchProtectionRulesResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['repositories'],
      summary: 'get branch protection rules',
      operationId: 'getBranchProtectionRules',
    },
  })
  .put('/repositories/:repository/settings/branch_protection', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.setBranchProtectionRulesParams,
    headers: RepositoriesModel.setBranchProtectionRulesHeaders,
    body: RepositoriesModel.setBranchProtectionRulesBody,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      412: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['repositories'], operationId: 'setBranchProtectionRules' },
  })
  .put('/repositories/:repository/refs/dump', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.dumpRefsParams,
    response: {
      201: 'RefsDump',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary:
        'Dump repository refs (tags, commits, branches) to object store\nDeprecated: a new API will introduce long running operations\n',
      operationId: 'dumpRefs',
    },
  })
  .put('/repositories/:repository/refs/restore', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.restoreRefsParams,
    body: 'RefsRestore',
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary:
        'Restore repository refs (tags, commits, branches) from object store.\nDeprecated: a new API will introduce long running operations\n',
      operationId: 'restoreRefs',
    },
  })
  .get('/repositories/:repository/dump', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.dumpStatusParams,
    query: RepositoriesModel.dumpStatusQuery,
    response: {
      200: 'RepositoryDumpStatus',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['repositories'],
      summary: 'Status of a repository dump task',
      operationId: 'dumpStatus',
    },
  })
  .post('/repositories/:repository/dump', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.dumpSubmitParams,
    response: { 202: 'TaskInfo', 400: 'Error', 401: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['repositories'],
      summary:
        'Backup the repository metadata (tags, commits, branches) and save the backup to the object store.',
      operationId: 'dumpSubmit',
    },
  })
  .get('/repositories/:repository/restore', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.restoreStatusParams,
    query: RepositoriesModel.restoreStatusQuery,
    response: {
      200: 'RepositoryRestoreStatus',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['repositories'],
      summary: 'Status of a restore request',
      operationId: 'restoreStatus',
    },
  })
  .post('/repositories/:repository/restore', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.restoreSubmitParams,
    body: 'RefsRestore',
    response: {
      202: 'TaskInfo',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['repositories'],
      summary: 'Restore repository from a dump in the object store',
      operationId: 'restoreSubmit',
    },
  })
  .get('/repositories/:repository/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.listTagsParams,
    query: RepositoriesModel.listTagsQuery,
    response: {
      200: 'RefList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['tags'], summary: 'list tags', operationId: 'listTags' },
  })
  .post('/repositories/:repository/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.createTagParams,
    body: 'TagCreation',
    response: {
      201: 'Ref',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['tags'], summary: 'create tag', operationId: 'createTag' },
  })
  .get('/repositories/:repository/tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getTagParams,
    response: {
      200: 'Ref',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['tags'], summary: 'get tag', operationId: 'getTag' },
  })
  .delete('/repositories/:repository/tags/:tag', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.deleteTagParams,
    query: RepositoriesModel.deleteTagQuery,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['tags'], summary: 'delete tag', operationId: 'deleteTag' },
  })
  .get('/repositories/:repository/branches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.listBranchesParams,
    query: RepositoriesModel.listBranchesQuery,
    response: {
      200: 'RefList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['branches'], summary: 'list branches', operationId: 'listBranches' },
  })
  .post('/repositories/:repository/branches', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.createBranchParams,
    body: 'BranchCreation',
    response: {
      201: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['branches'], summary: 'create branch', operationId: 'createBranch' },
  })
  .get('/repositories/:repository/refs/:sourceRef/commits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.logCommitsParams,
    query: RepositoriesModel.logCommitsQuery,
    response: {
      200: 'CommitList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['refs'],
      summary:
        'get commit log from ref. If both objects and prefixes are empty, return all commits.',
      operationId: 'logCommits',
    },
  })
  .post('/repositories/:repository/branches/:branch/commits', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.commitParams,
    query: RepositoriesModel.commitQuery,
    body: 'CommitCreation',
    response: {
      201: 'Commit',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      412: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['commits'], summary: 'create commit', operationId: 'commit' },
  })
  .post('/repositories/:repository/commits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.CreateCommitRecordParams,
    body: 'CommitRecordCreation',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'create commit record',
      operationId: 'CreateCommitRecord',
    },
  })
  .get('/repositories/:repository/branches/:branch', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getBranchParams,
    response: {
      200: 'Ref',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['branches'], summary: 'get branch', operationId: 'getBranch' },
  })
  .put('/repositories/:repository/branches/:branch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.resetBranchParams,
    body: 'ResetCreation',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['branches'], summary: 'reset branch', operationId: 'resetBranch' },
  })
  .delete('/repositories/:repository/branches/:branch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.deleteBranchParams,
    query: RepositoriesModel.deleteBranchQuery,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['branches'], summary: 'delete branch', operationId: 'deleteBranch' },
  })
  .put('/repositories/:repository/branches/:branch/hard_reset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.hardResetBranchParams,
    query: RepositoriesModel.hardResetBranchQuery,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['experimental'],
      summary: 'hard reset branch',
      description: 'Relocate branch to refer to ref.  Branch must not contain uncommitted data.',
      operationId: 'hardResetBranch',
    },
  })
  .post('/repositories/:repository/branches/:branch/revert', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.revertBranchParams,
    body: 'RevertCreation',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['branches'], summary: 'revert', operationId: 'revertBranch' },
  })
  .post('/repositories/:repository/branches/:branch/cherry-pick', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.cherryPickParams,
    body: 'CherryPickCreation',
    response: {
      201: 'Commit',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['branches'],
      summary: 'Replay the changes from the given commit on the branch',
      operationId: 'cherryPick',
    },
  })
  .get('/repositories/:repository/refs/:sourceRef/merge/:destinationBranch', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.findMergeBaseParams,
    response: {
      200: 'FindMergeBaseResult',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['refs'],
      summary: 'find the merge base for 2 references',
      operationId: 'findMergeBase',
    },
  })
  .post(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.mergeIntoBranchParams,
      body: 'Merge',
      response: {
        200: 'MergeResult',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'MergeResult',
        412: 'Error',
        429: t.Void(),
        default: 'Error',
      },
      detail: { tags: ['refs'], summary: 'merge references', operationId: 'mergeIntoBranch' },
    },
  )
  .get('/repositories/:repository/branches/:branch/diff', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.diffBranchParams,
    query: RepositoriesModel.diffBranchQuery,
    response: {
      200: 'DiffList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['branches'], summary: 'diff branch', operationId: 'diffBranch' },
  })
  .get('/repositories/:repository/refs/:sourceRef/diff/:rightRef', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.diffRefsParams,
    query: RepositoriesModel.diffRefsQuery,
    response: {
      200: 'DiffList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['refs'], summary: 'diff references', operationId: 'diffRefs' },
  })
  .get('/repositories/:repository/commits/:commitId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getCommitParams,
    response: {
      200: 'Commit',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['commits'], summary: 'get commit', operationId: 'getCommit' },
  })
  .get('/repositories/:repository/refs/:sourceRef/objects', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getObjectParams,
    query: RepositoriesModel.getObjectQuery,
    headers: RepositoriesModel.getObjectHeaders,
    response: {
      200: t.Void(),
      206: t.Void(),
      302: t.Void(),
      304: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      410: 'Error',
      416: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['objects'], summary: 'get object content', operationId: 'getObject' },
  })
  .head('/repositories/:repository/refs/:sourceRef/objects', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.headObjectParams,
    query: RepositoriesModel.headObjectQuery,
    headers: RepositoriesModel.headObjectHeaders,
    response: {
      200: t.Void(),
      206: t.Void(),
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      410: t.Void(),
      416: t.Void(),
      429: t.Void(),
      default: t.Void(),
    },
    detail: { tags: ['objects'], summary: 'check if object exists', operationId: 'headObject' },
  })
  .post('/repositories/:repository/branches/:branch/staging/pmpu', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.createPresignMultipartUploadParams,
    query: RepositoriesModel.createPresignMultipartUploadQuery,
    response: {
      201: 'PresignMultipartUpload',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['experimental'],
      summary: 'Initiate a multipart upload',
      description:
        'Initiates a multipart upload and returns an upload ID with presigned URLs for each part (optional).\nPart numbers starts with 1. Each part except the last one has minimum size depends on the underlying blockstore implementation.\nFor example working with S3 blockstore, minimum size is 5MB (excluding the last part).\n',
      operationId: 'createPresignMultipartUpload',
    },
  })
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.completePresignMultipartUploadParams,
      query: RepositoriesModel.completePresignMultipartUploadQuery,
      body: 'CompletePresignMultipartUpload',
      response: {
        200: 'ObjectStats',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        409: 'StagingLocation',
        429: t.Void(),
        default: 'Error',
      },
      detail: {
        tags: ['experimental'],
        summary: 'Complete a presign multipart upload request',
        description: 'Completes a presign multipart upload by assembling the uploaded parts.',
        operationId: 'completePresignMultipartUpload',
      },
    },
  )
  .delete(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.abortPresignMultipartUploadParams,
      query: RepositoriesModel.abortPresignMultipartUploadQuery,
      body: 'AbortPresignMultipartUpload',
      response: {
        204: t.Void(),
        400: 'Error',
        401: 'Error',
        404: 'Error',
        429: t.Void(),
        default: 'Error',
      },
      detail: {
        tags: ['experimental'],
        summary: 'Abort a presign multipart upload',
        description: 'Aborts a presign multipart upload.',
        operationId: 'abortPresignMultipartUpload',
      },
    },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.uploadPartParams,
      query: RepositoriesModel.uploadPartQuery,
      body: 'UploadPartFrom',
      response: {
        200: 'UploadTo',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        429: t.Void(),
        default: 'Error',
      },
      detail: {
        tags: ['experimental'],
        description: 'Return a presigned URL to upload into a presigned multipart upload.',
        operationId: 'uploadPart',
      },
    },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber/copy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.uploadPartCopyParams,
      query: RepositoriesModel.uploadPartCopyQuery,
      body: 'UploadPartCopyFrom',
      response: {
        204: t.Void(),
        400: 'Error',
        401: 'Error',
        404: 'Error',
        429: t.Void(),
        default: 'Error',
      },
      detail: {
        tags: ['experimental'],
        description: 'Upload a part by copying part of another object.',
        operationId: 'uploadPartCopy',
      },
    },
  )
  .get('/repositories/:repository/branches/:branch/staging/backing', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getPhysicalAddressParams,
    query: RepositoriesModel.getPhysicalAddressQuery,
    response: {
      200: 'StagingLocation',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['staging'],
      summary: 'generate an address to which the client can upload an object',
      operationId: 'getPhysicalAddress',
    },
  })
  .put(
    '/repositories/:repository/branches/:branch/staging/backing',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.linkPhysicalAddressParams,
      query: RepositoriesModel.linkPhysicalAddressQuery,
      headers: RepositoriesModel.linkPhysicalAddressHeaders,
      body: 'StagingMetadata',
      response: {
        200: 'ObjectStats',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'StagingLocation',
        412: 'Error',
        429: t.Void(),
        501: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['staging'],
        summary: 'associate staging on this physical address with a path',
        description:
          "Link the physical address with the path in lakeFS, creating an uncommitted change.\nThe given address can be one generated by getPhysicalAddress, or an address outside the repository's storage namespace.\n",
        operationId: 'linkPhysicalAddress',
      },
    },
  )
  .get('/repositories/:repository/branches/:branch/import', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.importStatusParams,
    query: RepositoriesModel.importStatusQuery,
    response: {
      200: 'ImportStatus',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['import'], summary: 'get import status', operationId: 'importStatus' },
  })
  .post('/repositories/:repository/branches/:branch/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.importStartParams,
    body: 'ImportCreation',
    response: {
      202: 'ImportCreationResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['import'],
      summary: 'import data from object store',
      operationId: 'importStart',
    },
  })
  .delete('/repositories/:repository/branches/:branch/import', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.importCancelParams,
    query: RepositoriesModel.importCancelQuery,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['import'], summary: 'cancel ongoing import', operationId: 'importCancel' },
  })
  .get(
    '/repositories/:repository/branches/:branch/objects/stage_allowed',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.uploadObjectPreflightParams,
      query: RepositoriesModel.uploadObjectPreflightQuery,
      response: {
        204: t.Void(),
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: t.Void(),
        default: 'Error',
      },
      detail: { tags: ['internal'], operationId: 'uploadObjectPreflight' },
    },
  )
  .put('/repositories/:repository/branches/:branch/objects', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.stageObjectParams,
    query: RepositoriesModel.stageObjectQuery,
    body: 'ObjectStageCreation',
    response: {
      201: 'ObjectStats',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: "stage an object's metadata for the given branch",
      operationId: 'stageObject',
    },
  })
  .post(
    '/repositories/:repository/branches/:branch/objects',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.uploadObjectParams,
      query: RepositoriesModel.uploadObjectQuery,
      headers: RepositoriesModel.uploadObjectHeaders,
      body: RepositoriesModel.uploadObjectBody,
      response: {
        201: 'ObjectStats',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        412: 'Error',
        429: t.Void(),
        501: 'Error',
        default: 'Error',
      },
      detail: { tags: ['objects'], operationId: 'uploadObject' },
    },
  )
  .delete('/repositories/:repository/branches/:branch/objects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.deleteObjectParams,
    query: RepositoriesModel.deleteObjectQuery,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['objects'],
      summary: 'delete object. Missing objects will not return a NotFound error.',
      operationId: 'deleteObject',
    },
  })
  .post(
    '/repositories/:repository/branches/:branch/objects/delete',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.deleteObjectsParams,
      query: RepositoriesModel.deleteObjectsQuery,
      body: 'PathList',
      response: {
        200: 'ObjectErrorList',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: t.Void(),
        default: 'Error',
      },
      detail: {
        tags: ['objects'],
        summary: 'delete objects. Missing objects will not return a NotFound error.',
        operationId: 'deleteObjects',
      },
    },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/copy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.copyObjectParams,
      query: RepositoriesModel.copyObjectQuery,
      body: 'ObjectCopyCreation',
      response: {
        201: 'ObjectStats',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        410: 'Error',
        429: t.Void(),
        default: 'Error',
      },
      detail: {
        tags: ['objects'],
        summary: 'create a copy of an object',
        operationId: 'copyObject',
      },
    },
  )
  .get('/repositories/:repository/refs/:sourceRef/objects/stat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.statObjectParams,
    query: RepositoriesModel.statObjectQuery,
    response: {
      200: 'ObjectStats',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      410: t.Void(),
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['objects'], summary: 'get object metadata', operationId: 'statObject' },
  })
  .put(
    '/repositories/:repository/branches/:branch/objects/stat/user_metadata',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.updateObjectUserMetadataParams,
      query: RepositoriesModel.updateObjectUserMetadataQuery,
      body: 'UpdateObjectUserMetadata',
      response: {
        201: t.Void(),
        400: 'Error',
        401: 'Error',
        404: 'Error',
        429: t.Void(),
        default: 'Error',
      },
      detail: {
        tags: ['objects', 'experimental'],
        summary: 'rewrite (all) object metadata',
        operationId: 'updateObjectUserMetadata',
      },
    },
  )
  .get(
    '/repositories/:repository/refs/:sourceRef/objects/underlyingProperties',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.getUnderlyingPropertiesParams,
      query: RepositoriesModel.getUnderlyingPropertiesQuery,
      response: {
        200: 'UnderlyingObjectProperties',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        429: t.Void(),
        default: 'Error',
      },
      detail: {
        tags: ['objects'],
        summary: 'get object properties on underlying storage',
        operationId: 'getUnderlyingProperties',
      },
    },
  )
  .get('/repositories/:repository/refs/:sourceRef/objects/ls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.listObjectsParams,
    query: RepositoriesModel.listObjectsQuery,
    response: {
      200: 'ObjectStatsList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['objects'],
      summary: 'list objects under a given prefix',
      operationId: 'listObjects',
    },
  })
  .post('/repositories/:repository/refs/:sourceRef/symlink', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.createSymlinkFileParams,
    query: RepositoriesModel.createSymlinkFileQuery,
    response: {
      201: 'StorageURI',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'creates symlink files corresponding to the given directory',
      operationId: 'createSymlinkFile',
    },
  })
  .get('/repositories/:repository/actions/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.listRepositoryRunsParams,
    query: RepositoriesModel.listRepositoryRunsQuery,
    response: {
      200: 'ActionRunList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['actions'], summary: 'list runs', operationId: 'listRepositoryRuns' },
  })
  .get('/repositories/:repository/actions/runs/:run_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getRunParams,
    response: {
      200: 'ActionRun',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['actions'], summary: 'get a run', operationId: 'getRun' },
  })
  .get('/repositories/:repository/actions/runs/:run_id/hooks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.listRunHooksParams,
    query: RepositoriesModel.listRunHooksQuery,
    response: {
      200: 'HookRunList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['actions'], summary: 'list run hooks', operationId: 'listRunHooks' },
  })
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks/:hook_run_id/output',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RepositoriesModel.getRunHookOutputParams,
      response: {
        200: t.Void(),
        400: 'Error',
        401: 'Error',
        404: 'Error',
        429: t.Void(),
        default: 'Error',
      },
      detail: {
        tags: ['actions'],
        summary: 'get run hook output',
        operationId: 'getRunHookOutput',
      },
    },
  )
  .get('/repositories/:repository/metadata/object/:type/:object_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getMetadataObjectParams,
    query: RepositoriesModel.getMetadataObjectQuery,
    response: {
      200: t.Void(),
      302: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'return a lakeFS metadata object by ID',
      operationId: 'getMetadataObject',
    },
  })
  .get('/repositories/:repository/metadata/meta_range/:meta_range', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getMetaRangeParams,
    response: {
      200: 'StorageURI',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['metadata'],
      summary: 'return URI to a meta-range file',
      operationId: 'getMetaRange',
    },
  })
  .get('/repositories/:repository/metadata/range/:range', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getRangeParams,
    response: {
      200: 'StorageURI',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['metadata'], summary: 'return URI to a range file', operationId: 'getRange' },
  })
  .get('/repositories/:repository/gc/rules/set_allowed', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.setGarbageCollectionRulesPreflightParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['internal'], operationId: 'setGarbageCollectionRulesPreflight' },
  })
  .get('/repositories/:repository/gc/rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.internalGetGarbageCollectionRulesParams,
    response: {
      200: 'GarbageCollectionRules',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      description: 'Deprecated; use getGCRules.',
      operationId: 'internalGetGarbageCollectionRules',
    },
  })
  .post('/repositories/:repository/gc/rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.internalSetGarbageCollectionRulesParams,
    body: 'GarbageCollectionRules',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      description: 'Deprecated; use setGCRules.',
      operationId: 'internalSetGarbageCollectionRules',
    },
  })
  .delete('/repositories/:repository/gc/rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.internalDeleteGarbageCollectionRulesParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      description: 'Deprecated; use deleteGCRules.',
      operationId: 'internalDeleteGarbageCollectionRules',
    },
  })
  .post('/repositories/:repository/gc/prepare_commits', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.prepareGarbageCollectionCommitsParams,
    response: {
      201: 'GarbageCollectionPrepareResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'save lists of active commits for garbage collection',
      operationId: 'prepareGarbageCollectionCommits',
    },
  })
  .post('/repositories/:repository/gc/prepare_commits/async', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.prepareGarbageCollectionCommitsAsyncParams,
    response: {
      202: 'TaskCreation',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'prepare gc commits',
      operationId: 'prepareGarbageCollectionCommitsAsync',
    },
  })
  .get('/repositories/:repository/gc/prepare_commits/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.prepareGarbageCollectionCommitsStatusParams,
    query: RepositoriesModel.prepareGarbageCollectionCommitsStatusQuery,
    response: {
      200: 'PrepareGarbageCollectionCommitsStatus',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'get status of prepare gc commits operation',
      operationId: 'prepareGarbageCollectionCommitsStatus',
    },
  })
  .post('/repositories/:repository/gc/prepare_uncommited', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.prepareGarbageCollectionUncommittedParams,
    body: 'PrepareGCUncommittedRequest',
    response: {
      201: 'PrepareGCUncommittedResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'save repository uncommitted metadata for garbage collection',
      operationId: 'prepareGarbageCollectionUncommitted',
    },
  })
  .get('/repositories/:repository/branch_protection/set_allowed', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.createBranchProtectionRulePreflightParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['internal'], operationId: 'createBranchProtectionRulePreflight' },
  })
  .get('/repositories/:repository/branch_protection', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.internalGetBranchProtectionRulesParams,
    response: {
      200: RepositoriesModel.internalGetBranchProtectionRulesResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'get branch protection rules',
      operationId: 'internalGetBranchProtectionRules',
    },
  })
  .post('/repositories/:repository/branch_protection', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.internalCreateBranchProtectionRuleParams,
    body: 'BranchProtectionRule',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['internal'], operationId: 'internalCreateBranchProtectionRule' },
  })
  .delete('/repositories/:repository/branch_protection', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.internalDeleteBranchProtectionRuleParams,
    body: RepositoriesModel.internalDeleteBranchProtectionRuleBody,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['internal'], operationId: 'internalDeleteBranchProtectionRule' },
  })
  .get('/repositories/:repository/pulls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.listPullRequestsParams,
    query: RepositoriesModel.listPullRequestsQuery,
    response: {
      200: 'PullRequestsList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['pulls', 'experimental'],
      summary: 'list pull requests',
      description:
        'Listed pull requests carry no description. Get a single pull request to read it.\n',
      operationId: 'listPullRequests',
    },
  })
  .post('/repositories/:repository/pulls', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.createPullRequestParams,
    body: 'PullRequestCreation',
    response: {
      201: 'PullRequestCreationResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['pulls', 'experimental'],
      summary: 'create pull request',
      operationId: 'createPullRequest',
    },
  })
  .get('/repositories/:repository/pulls/:pull_request', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.getPullRequestParams,
    response: {
      200: 'PullRequest',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['pulls', 'experimental'],
      summary: 'get pull request',
      operationId: 'getPullRequest',
    },
  })
  .patch('/repositories/:repository/pulls/:pull_request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.updatePullRequestParams,
    body: 'PullRequestBasic',
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['pulls', 'experimental'],
      summary: 'update pull request',
      operationId: 'updatePullRequest',
    },
  })
  .put('/repositories/:repository/pulls/:pull_request/merge', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepositoriesModel.mergePullRequestParams,
    response: {
      200: 'MergeResult',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'MergeResult',
      412: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['pulls', 'experimental'],
      summary: 'merge pull request',
      operationId: 'mergePullRequest',
    },
  })
