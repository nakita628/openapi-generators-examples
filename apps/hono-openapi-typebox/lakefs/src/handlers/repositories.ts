import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RepositorySchema,
  RepositoryMetadataSchema,
  RepositoryMetadataSetSchema,
  RepositoryMetadataKeysSchema,
  RepositoryListSchema,
  FindMergeBaseResultSchema,
  MergeResultSchema,
  RepositoryCreationSchema,
  PathListSchema,
  ObjectStatsSchema,
  ObjectStatsListSchema,
  UpdateObjectUserMetadataSchema,
  ObjectCopyCreationSchema,
  ObjectStageCreationSchema,
  UnderlyingObjectPropertiesSchema,
  RefSchema,
  RefListSchema,
  DiffListSchema,
  ResetCreationSchema,
  RevertCreationSchema,
  CherryPickCreationSchema,
  CommitSchema,
  CommitListSchema,
  CommitCreationSchema,
  CommitRecordCreationSchema,
  MergeSchema,
  BranchCreationSchema,
  TagCreationSchema,
  TaskInfoSchema,
  RepositoryDumpStatusSchema,
  RepositoryRestoreStatusSchema,
  RefsDumpSchema,
  RefsRestoreSchema,
  StorageURISchema,
  ErrorSchema,
  ObjectErrorListSchema,
  ActionRunSchema,
  ActionRunListSchema,
  HookRunListSchema,
  StagingLocationSchema,
  StagingMetadataSchema,
  GarbageCollectionPrepareResponseSchema,
  PrepareGarbageCollectionCommitsStatusSchema,
  PrepareGCUncommittedRequestSchema,
  PrepareGCUncommittedResponseSchema,
  GarbageCollectionRulesSchema,
  BranchProtectionRuleSchema,
  ImportCreationSchema,
  ImportStatusSchema,
  ImportCreationResponseSchema,
  TaskCreationSchema,
  PresignMultipartUploadSchema,
  UploadPartFromSchema,
  UploadPartCopyFromSchema,
  UploadToSchema,
  CompletePresignMultipartUploadSchema,
  AbortPresignMultipartUploadSchema,
  PullRequestBasicSchema,
  PullRequestSchema,
  PullRequestsListSchema,
  PullRequestCreationSchema,
  PullRequestCreationResponseSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  NotFoundResponse,
  ConflictResponse,
  PreconditionFailedResponse,
  BadRequestResponse,
  ForbiddenResponse,
  ValidationErrorResponse,
  NotImplementedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const repositoriesHandler = new Hono()
  .get(
    '/repositories',
    describeRoute({
      tags: ['repositories'],
      operationId: 'listRepositories',
      summary: 'list repositories',
      responses: {
        '200': {
          description: 'repository list',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RepositoryListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories',
    describeRoute({
      tags: ['repositories'],
      operationId: 'createRepository',
      summary: 'create repository',
      responses: {
        '201': {
          description: 'repository',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RepositorySchema)) },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '409': ConflictResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(RepositoryCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository',
    describeRoute({
      tags: ['repositories'],
      operationId: 'getRepository',
      summary: 'get repository',
      responses: {
        '200': {
          description: 'repository',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RepositorySchema)) },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository',
    describeRoute({
      tags: ['repositories'],
      operationId: 'deleteRepository',
      summary: 'delete repository',
      responses: {
        '204': { description: 'repository deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata',
    describeRoute({
      tags: ['repositories'],
      operationId: 'getRepositoryMetadata',
      summary: 'get repository metadata',
      responses: {
        '200': {
          description: 'repository metadata',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RepositoryMetadataSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/metadata',
    describeRoute({
      tags: ['internal'],
      operationId: 'setRepositoryMetadata',
      summary: 'set repository metadata',
      description:
        'Set repository metadata. This will only add or update the provided keys, and will not remove any existing keys.\n',
      responses: {
        '204': { description: 'repository metadata set successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(RepositoryMetadataSetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/metadata',
    describeRoute({
      tags: ['internal'],
      operationId: 'deleteRepositoryMetadata',
      summary: 'delete repository metadata',
      description: "Delete specified keys from the repository's metadata.\n",
      responses: {
        '204': { description: 'repository metadata keys deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(RepositoryMetadataKeysSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/settings/gc_rules',
    describeRoute({
      tags: ['repositories'],
      operationId: 'getGCRules',
      summary: 'get repository GC rules',
      responses: {
        '200': {
          description: 'repository GC rules',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GarbageCollectionRulesSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/settings/gc_rules',
    describeRoute({
      tags: ['repositories'],
      operationId: 'setGCRules',
      responses: {
        '204': { description: 'set garbage collection rules successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(GarbageCollectionRulesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/settings/gc_rules',
    describeRoute({
      tags: ['repositories'],
      operationId: 'deleteGCRules',
      responses: {
        '204': { description: 'deleted garbage collection rules successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/settings/branch_protection',
    describeRoute({
      tags: ['repositories'],
      operationId: 'getBranchProtectionRules',
      summary: 'get branch protection rules',
      responses: {
        '200': {
          description: 'branch protection rules',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BranchProtectionRuleSchema))),
            },
          },
          headers: {
            ETag: {
              schema: { type: 'string', description: 'ETag of the branch protection rules' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/settings/branch_protection',
    describeRoute({
      tags: ['repositories'],
      operationId: 'setBranchProtectionRules',
      responses: {
        '204': { description: 'branch protection rule created successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '412': PreconditionFailedResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(Type.Array(BranchProtectionRuleSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/refs/dump',
    describeRoute({
      tags: ['internal'],
      operationId: 'dumpRefs',
      summary:
        'Dump repository refs (tags, commits, branches) to object store\nDeprecated: a new API will introduce long running operations\n',
      responses: {
        '201': {
          description: 'refs dump',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RefsDumpSchema)) } },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/refs/restore',
    describeRoute({
      tags: ['internal'],
      operationId: 'restoreRefs',
      summary:
        'Restore repository refs (tags, commits, branches) from object store.\nDeprecated: a new API will introduce long running operations\n',
      responses: {
        '200': { description: 'refs successfully loaded' },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(RefsRestoreSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/dump',
    describeRoute({
      tags: ['repositories'],
      operationId: 'dumpStatus',
      summary: 'Status of a repository dump task',
      responses: {
        '200': {
          description: 'dump task status',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepositoryDumpStatusSchema)),
            },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/dump',
    describeRoute({
      tags: ['repositories'],
      operationId: 'dumpSubmit',
      summary:
        'Backup the repository metadata (tags, commits, branches) and save the backup to the object store.',
      responses: {
        '202': {
          description: 'dump task information',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskInfoSchema)) } },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/restore',
    describeRoute({
      tags: ['repositories'],
      operationId: 'restoreStatus',
      summary: 'Status of a restore request',
      responses: {
        '200': {
          description: 'restore task status',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepositoryRestoreStatusSchema)),
            },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/restore',
    describeRoute({
      tags: ['repositories'],
      operationId: 'restoreSubmit',
      summary: 'Restore repository from a dump in the object store',
      responses: {
        '202': {
          description: 'restore task created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskInfoSchema)) } },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(RefsRestoreSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/tags',
    describeRoute({
      tags: ['tags'],
      operationId: 'listTags',
      summary: 'list tags',
      responses: {
        '200': {
          description: 'tag list',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RefListSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/tags',
    describeRoute({
      tags: ['tags'],
      operationId: 'createTag',
      summary: 'create tag',
      responses: {
        '201': {
          description: 'tag',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RefSchema)) } },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(TagCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/tags/:tag',
    describeRoute({
      tags: ['tags'],
      operationId: 'getTag',
      summary: 'get tag',
      responses: {
        '200': {
          description: 'tag',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RefSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), tag: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/tags/:tag',
    describeRoute({
      tags: ['tags'],
      operationId: 'deleteTag',
      summary: 'delete tag',
      responses: {
        '204': { description: 'tag deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), tag: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches',
    describeRoute({
      tags: ['branches'],
      operationId: 'listBranches',
      summary: 'list branches',
      responses: {
        '200': {
          description: 'branch list',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RefListSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches',
    describeRoute({
      tags: ['branches'],
      operationId: 'createBranch',
      summary: 'create branch',
      responses: {
        '201': {
          description: 'reference',
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(BranchCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/commits',
    describeRoute({
      tags: ['refs'],
      operationId: 'logCommits',
      summary:
        'get commit log from ref. If both objects and prefixes are empty, return all commits.',
      responses: {
        '200': {
          description: 'commit log',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommitListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), ref: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/commits',
    describeRoute({
      tags: ['commits'],
      operationId: 'commit',
      summary: 'create commit',
      responses: {
        '201': {
          description: 'commit',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CommitSchema)) } },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '412': PreconditionFailedResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ source_metarange: Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CommitCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/commits',
    describeRoute({
      tags: ['internal'],
      operationId: 'CreateCommitRecord',
      summary: 'create commit record',
      responses: {
        '204': { description: 'commit record created' },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(CommitRecordCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch',
    describeRoute({
      tags: ['branches'],
      operationId: 'getBranch',
      summary: 'get branch',
      responses: {
        '200': {
          description: 'branch',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RefSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch',
    describeRoute({
      tags: ['branches'],
      operationId: 'resetBranch',
      summary: 'reset branch',
      responses: {
        '204': { description: 'reset successful' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ResetCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch',
    describeRoute({
      tags: ['branches'],
      operationId: 'deleteBranch',
      summary: 'delete branch',
      responses: {
        '204': { description: 'branch deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/hard_reset',
    describeRoute({
      tags: ['experimental'],
      operationId: 'hardResetBranch',
      summary: 'hard reset branch',
      description: 'Relocate branch to refer to ref.  Branch must not contain uncommitted data.',
      responses: {
        '204': { description: 'reset successful' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/revert',
    describeRoute({
      tags: ['branches'],
      operationId: 'revertBranch',
      summary: 'revert',
      responses: {
        '204': { description: 'revert successful' },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': {
          description: 'Conflict Found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(RevertCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/cherry-pick',
    describeRoute({
      tags: ['branches'],
      operationId: 'cherryPick',
      summary: 'Replay the changes from the given commit on the branch',
      responses: {
        '201': {
          description: 'the cherry-pick commit',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CommitSchema)) } },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': {
          description: 'Conflict Found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CherryPickCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    describeRoute({
      tags: ['refs'],
      operationId: 'findMergeBase',
      summary: 'find the merge base for 2 references',
      responses: {
        '200': {
          description: 'Found the merge base',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FindMergeBaseResultSchema)) },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          repository: Type.String(),
          sourceRef: Type.String(),
          destinationBranch: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    describeRoute({
      tags: ['refs'],
      operationId: 'mergeIntoBranch',
      summary: 'merge references',
      responses: {
        '200': {
          description: 'merge completed',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MergeResultSchema)) },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': {
          description:
            'Conflict\nDeprecated: content schema will return Error format and not an empty MergeResult\n',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MergeResultSchema)) },
          },
        },
        '412': {
          description: 'precondition failed (e.g. a pre-merge hook returned a failure)',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          repository: Type.String(),
          sourceRef: Type.String(),
          destinationBranch: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MergeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/diff',
    describeRoute({
      tags: ['branches'],
      operationId: 'diffBranch',
      summary: 'diff branch',
      responses: {
        '200': {
          description: 'diff of branch uncommitted changes',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DiffListSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:leftRef/diff/:rightRef',
    describeRoute({
      tags: ['refs'],
      operationId: 'diffRefs',
      summary: 'diff references',
      responses: {
        '200': {
          description: 'diff between refs',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DiffListSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ repository: Type.String(), leftRef: Type.String(), rightRef: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/commits/:commitId',
    describeRoute({
      tags: ['commits'],
      operationId: 'getCommit',
      summary: 'get commit',
      responses: {
        '200': {
          description: 'commit',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CommitSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), commitId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects',
    describeRoute({
      tags: ['objects'],
      operationId: 'getObject',
      summary: 'get object content',
      responses: {
        '200': {
          description: 'object content',
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          headers: {
            'Content-Length': { schema: { type: 'integer', format: 'int64' } },
            'Last-Modified': { schema: { type: 'string' } },
            ETag: { schema: { type: 'string' } },
          },
        },
        '206': {
          description: 'partial object content',
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          headers: {
            'Content-Length': { schema: { type: 'integer', format: 'int64' } },
            'Content-Range': { schema: { type: 'string', pattern: '^bytes=((\\d*-\\d*,? ?)+)$' } },
            'Last-Modified': { schema: { type: 'string' } },
            ETag: { schema: { type: 'string' } },
          },
        },
        '302': {
          description: 'Redirect to a pre-signed URL for the object',
          headers: { Location: { schema: { type: 'string' } } },
        },
        '304': { description: 'Content not modified' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '410': {
          description: 'object expired',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '416': {
          description: 'Requested Range Not Satisfiable',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), ref: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          range: Type.Optional(Type.String({ pattern: '^bytes=((\\d*-\\d*,? ?)+)$' })),
          'if-none-match': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/repositories/:repository/refs/:ref/objects',
    describeRoute({
      tags: ['objects'],
      operationId: 'headObject',
      summary: 'check if object exists',
      responses: {
        '200': {
          description: 'object exists',
          headers: {
            'Content-Length': { schema: { type: 'integer', format: 'int64' } },
            'Last-Modified': { schema: { type: 'string' } },
            ETag: { schema: { type: 'string' } },
          },
        },
        '206': {
          description: 'partial object content info',
          headers: {
            'Content-Length': { schema: { type: 'integer', format: 'int64' } },
            'Content-Range': { schema: { type: 'string', pattern: '^bytes=((\\d*-\\d*,? ?)+)$' } },
            'Last-Modified': { schema: { type: 'string' } },
            ETag: { schema: { type: 'string' } },
          },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'object not found' },
        '410': { description: 'object expired' },
        '416': { description: 'Requested Range Not Satisfiable' },
        '429': { description: 'too many requests' },
        default: { description: 'internal server error' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), ref: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          range: Type.Optional(Type.String({ pattern: '^bytes=((\\d*-\\d*,? ?)+)$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/staging/pmpu',
    describeRoute({
      tags: ['experimental'],
      operationId: 'createPresignMultipartUpload',
      summary: 'Initiate a multipart upload',
      description:
        'Initiates a multipart upload and returns an upload ID with presigned URLs for each part (optional).\nPart numbers starts with 1. Each part except the last one has minimum size depends on the underlying blockstore implementation.\nFor example working with S3 blockstore, minimum size is 5MB (excluding the last part).\n',
      responses: {
        '201': {
          description: 'Presign multipart upload initiated',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PresignMultipartUploadSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    describeRoute({
      tags: ['experimental'],
      operationId: 'completePresignMultipartUpload',
      summary: 'Complete a presign multipart upload request',
      description: 'Completes a presign multipart upload by assembling the uploaded parts.',
      responses: {
        '200': {
          description: 'Presign multipart upload completed',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectStatsSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '409': {
          description: 'conflict with a commit, try here',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StagingLocationSchema)) },
          },
        },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ repository: Type.String(), branch: Type.String(), uploadId: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    validator('json', toStandardSchemaV1(CompletePresignMultipartUploadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    describeRoute({
      tags: ['experimental'],
      operationId: 'abortPresignMultipartUpload',
      summary: 'Abort a presign multipart upload',
      description: 'Aborts a presign multipart upload.',
      responses: {
        '204': { description: 'Presign multipart upload aborted' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ repository: Type.String(), branch: Type.String(), uploadId: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    validator('json', toStandardSchemaV1(AbortPresignMultipartUploadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber',
    describeRoute({
      tags: ['experimental'],
      operationId: 'uploadPart',
      description: 'Return a presigned URL to upload into a presigned multipart upload.',
      responses: {
        '200': {
          description: 'presigned URL to use for upload',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UploadToSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    validator('json', toStandardSchemaV1(UploadPartFromSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber/copy',
    describeRoute({
      tags: ['experimental'],
      operationId: 'uploadPartCopy',
      description: 'Upload a part by copying part of another object.',
      responses: {
        '204': {
          description: 'part copied',
          headers: {
            ETag: {
              schema: {
                type: 'string',
                description: 'ETag of the uploaded part, pass in completion',
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    validator('json', toStandardSchemaV1(UploadPartCopyFromSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/staging/backing',
    describeRoute({
      tags: ['staging'],
      operationId: 'getPhysicalAddress',
      summary: 'generate an address to which the client can upload an object',
      responses: {
        '200': {
          description: 'physical address for staging area',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StagingLocationSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/backing',
    describeRoute({
      tags: ['staging'],
      operationId: 'linkPhysicalAddress',
      summary: 'associate staging on this physical address with a path',
      description:
        "Link the physical address with the path in lakeFS, creating an uncommitted change.\nThe given address can be one generated by getPhysicalAddress, or an address outside the repository's storage namespace.\n",
      responses: {
        '200': {
          description: 'object metadata',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectStatsSchema)) },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': ServerErrorResponse,
        '409': {
          description: 'conflict with a commit, try here',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StagingLocationSchema)) },
          },
        },
        '412': PreconditionFailedResponse,
        '429': { description: 'too many requests' },
        '501': NotImplementedResponse,
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-none-match': Type.Optional(Type.String()),
          'if-match': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StagingMetadataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/import',
    describeRoute({
      tags: ['import'],
      operationId: 'importStatus',
      summary: 'get import status',
      responses: {
        '200': {
          description: 'import status',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportStatusSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/import',
    describeRoute({
      tags: ['import'],
      operationId: 'importStart',
      summary: 'import data from object store',
      responses: {
        '202': {
          description: 'Import started',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImportCreationResponseSchema)),
            },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ImportCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/import',
    describeRoute({
      tags: ['import'],
      operationId: 'importCancel',
      summary: 'cancel ongoing import',
      responses: {
        '204': { description: 'import canceled successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branches/:branch/objects/stage_allowed',
    describeRoute({
      tags: ['internal'],
      operationId: 'uploadObjectPreflight',
      responses: {
        '204': {
          description:
            'User has permissions to upload this object. This does not guarantee that the upload will be successful or even possible. It indicates only the permission at the time of calling this endpoint',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/objects',
    describeRoute({
      deprecated: true,
      tags: ['internal'],
      operationId: 'stageObject',
      summary: "stage an object's metadata for the given branch",
      responses: {
        '201': {
          description: 'object metadata',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectStatsSchema)) },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    validator('json', toStandardSchemaV1(ObjectStageCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects',
    describeRoute({
      tags: ['objects'],
      operationId: 'uploadObject',
      responses: {
        '201': {
          description: 'object metadata',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectStatsSchema)) },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '412': PreconditionFailedResponse,
        '429': { description: 'too many requests' },
        '501': NotImplementedResponse,
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-none-match': Type.Optional(Type.String()),
          'if-match': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          content: Type.Optional(
            Type.String({
              description: 'Only a single file per upload which must be named "content".',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branches/:branch/objects',
    describeRoute({
      tags: ['objects'],
      operationId: 'deleteObject',
      summary: 'delete object. Missing objects will not return a NotFound error.',
      responses: {
        '204': { description: 'object deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/delete',
    describeRoute({
      tags: ['objects'],
      operationId: 'deleteObjects',
      summary: 'delete objects. Missing objects will not return a NotFound error.',
      responses: {
        '200': {
          description: 'Delete objects response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectErrorListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(PathListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/copy',
    describeRoute({
      tags: ['objects'],
      operationId: 'copyObject',
      summary: 'create a copy of an object',
      responses: {
        '201': {
          description: 'Copy object response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectStatsSchema)) },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '410': {
          description: 'source object expired',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ dest_path: Type.String() }))),
    validator('json', toStandardSchemaV1(ObjectCopyCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/stat',
    describeRoute({
      tags: ['objects'],
      operationId: 'statObject',
      summary: 'get object metadata',
      responses: {
        '200': {
          description: 'object metadata',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectStatsSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '410': { description: 'object gone (but partial metadata may be available)' },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), ref: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/branches/:branch/objects/stat/user_metadata',
    describeRoute({
      tags: ['objects', 'experimental'],
      operationId: 'updateObjectUserMetadata',
      summary: 'rewrite (all) object metadata',
      responses: {
        '201': { description: 'User metadata updated' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateObjectUserMetadataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/underlyingProperties',
    describeRoute({
      tags: ['objects'],
      operationId: 'getUnderlyingProperties',
      summary: 'get object properties on underlying storage',
      responses: {
        '200': {
          description: 'object metadata on underlying storage',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnderlyingObjectPropertiesSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), ref: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/ls',
    describeRoute({
      tags: ['objects'],
      operationId: 'listObjects',
      summary: 'list objects under a given prefix',
      responses: {
        '200': {
          description: 'object listing',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectStatsListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), ref: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/refs/:branch/symlink',
    describeRoute({
      tags: ['internal'],
      operationId: 'createSymlinkFile',
      summary: 'creates symlink files corresponding to the given directory',
      responses: {
        '201': {
          description: 'location created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StorageURISchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), branch: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ location: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs',
    describeRoute({
      tags: ['actions'],
      operationId: 'listRepositoryRuns',
      summary: 'list runs',
      responses: {
        '200': {
          description: 'list action runs',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ActionRunListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id',
    describeRoute({
      tags: ['actions'],
      operationId: 'getRun',
      summary: 'get a run',
      responses: {
        '200': {
          description: 'action run result',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ActionRunSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), run_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks',
    describeRoute({
      tags: ['actions'],
      operationId: 'listRunHooks',
      summary: 'list run hooks',
      responses: {
        '200': {
          description: 'list specific run hooks',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HookRunListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), run_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks/:hook_run_id/output',
    describeRoute({
      tags: ['actions'],
      operationId: 'getRunHookOutput',
      summary: 'get run hook output',
      responses: {
        '200': {
          description: 'run hook output',
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          repository: Type.String(),
          run_id: Type.String(),
          hook_run_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/object/:type/:object_id',
    describeRoute({
      tags: ['internal'],
      operationId: 'getMetadataObject',
      summary: 'return a lakeFS metadata object by ID',
      responses: {
        '200': {
          description: 'object content',
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          headers: { 'Content-Length': { schema: { type: 'integer', format: 'int64' } } },
        },
        '302': {
          description: 'Redirect to a pre-signed URL for the object',
          headers: { Location: { schema: { type: 'string' } } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          repository: Type.String(),
          object_id: Type.String(),
          type: Type.Union([Type.Literal('range'), Type.Literal('meta_range')]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/meta_range/:meta_range',
    describeRoute({
      tags: ['metadata'],
      operationId: 'getMetaRange',
      summary: 'return URI to a meta-range file',
      responses: {
        '200': {
          description: 'meta-range URI',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StorageURISchema)) },
          },
          headers: { Location: { schema: { type: 'string' }, description: 'redirect to S3' } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), meta_range: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/metadata/range/:range',
    describeRoute({
      tags: ['metadata'],
      operationId: 'getRange',
      summary: 'return URI to a range file',
      responses: {
        '200': {
          description: 'range URI',
          headers: { Location: { schema: { type: 'string' }, description: 'redirect to S3' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StorageURISchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), range: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/rules/set_allowed',
    describeRoute({
      tags: ['internal'],
      operationId: 'setGarbageCollectionRulesPreflight',
      responses: {
        '204': {
          description: 'User has permissions to set garbage collection rules on this repository',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/rules',
    describeRoute({
      deprecated: true,
      tags: ['internal'],
      operationId: 'internalGetGarbageCollectionRules',
      description: 'Deprecated; use getGCRules.',
      responses: {
        '200': {
          description: 'gc rule list',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GarbageCollectionRulesSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/rules',
    describeRoute({
      deprecated: true,
      tags: ['internal'],
      operationId: 'internalSetGarbageCollectionRules',
      description: 'Deprecated; use setGCRules.',
      responses: {
        '204': { description: 'set garbage collection rules successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(GarbageCollectionRulesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/gc/rules',
    describeRoute({
      deprecated: true,
      tags: ['internal'],
      operationId: 'internalDeleteGarbageCollectionRules',
      description: 'Deprecated; use deleteGCRules.',
      responses: {
        '204': { description: 'deleted garbage collection rules successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_commits',
    describeRoute({
      tags: ['internal'],
      operationId: 'prepareGarbageCollectionCommits',
      summary: 'save lists of active commits for garbage collection',
      responses: {
        '201': {
          description: 'paths to commit dataset',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GarbageCollectionPrepareResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_commits/async',
    describeRoute({
      tags: ['internal'],
      operationId: 'prepareGarbageCollectionCommitsAsync',
      summary: 'prepare gc commits',
      responses: {
        '202': {
          description: 'GC prepare task started',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskCreationSchema)) },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/gc/prepare_commits/status',
    describeRoute({
      tags: ['internal'],
      operationId: 'prepareGarbageCollectionCommitsStatus',
      summary: 'get status of prepare gc commits operation',
      responses: {
        '200': {
          description: 'prepare GC commits task status',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PrepareGarbageCollectionCommitsStatusSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/gc/prepare_uncommited',
    describeRoute({
      tags: ['internal'],
      operationId: 'prepareGarbageCollectionUncommitted',
      summary: 'save repository uncommitted metadata for garbage collection',
      responses: {
        '201': {
          description: 'paths to commit dataset',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PrepareGCUncommittedResponseSchema)),
            },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(PrepareGCUncommittedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branch_protection/set_allowed',
    describeRoute({
      tags: ['internal'],
      operationId: 'createBranchProtectionRulePreflight',
      responses: {
        '204': {
          description: 'User has permissions to create a branch protection rule in this repository',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/branch_protection',
    describeRoute({
      deprecated: true,
      tags: ['internal'],
      operationId: 'internalGetBranchProtectionRules',
      summary: 'get branch protection rules',
      responses: {
        '200': {
          description: 'branch protection rules',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BranchProtectionRuleSchema))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/branch_protection',
    describeRoute({
      deprecated: true,
      tags: ['internal'],
      operationId: 'internalCreateBranchProtectionRule',
      responses: {
        '204': { description: 'branch protection rule created successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(BranchProtectionRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:repository/branch_protection',
    describeRoute({
      deprecated: true,
      tags: ['internal'],
      operationId: 'internalDeleteBranchProtectionRule',
      responses: {
        '204': { description: 'branch protection rule deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ pattern: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/pulls',
    describeRoute({
      tags: ['pulls', 'experimental'],
      operationId: 'listPullRequests',
      summary: 'list pull requests',
      description:
        'Listed pull requests carry no description. Get a single pull request to read it.\n',
      responses: {
        '200': {
          description: 'list of pull requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PullRequestsListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:repository/pulls',
    describeRoute({
      tags: ['pulls', 'experimental'],
      operationId: 'createPullRequest',
      summary: 'create pull request',
      responses: {
        '201': {
          description: 'pull request created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PullRequestCreationResponseSchema)),
            },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ repository: Type.String() }))),
    validator('json', toStandardSchemaV1(PullRequestCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:repository/pulls/:pull_request',
    describeRoute({
      tags: ['pulls', 'experimental'],
      operationId: 'getPullRequest',
      summary: 'get pull request',
      responses: {
        '200': {
          description: 'pull request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PullRequestSchema)) },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), pull_request: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/repositories/:repository/pulls/:pull_request',
    describeRoute({
      tags: ['pulls', 'experimental'],
      operationId: 'updatePullRequest',
      summary: 'update pull request',
      responses: {
        '200': { description: 'pull request updated successfully' },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), pull_request: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PullRequestBasicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:repository/pulls/:pull_request/merge',
    describeRoute({
      tags: ['pulls', 'experimental'],
      operationId: 'mergePullRequest',
      summary: 'merge pull request',
      responses: {
        '200': {
          description: 'merge completed',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MergeResultSchema)) },
          },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': {
          description:
            'Conflict\nDeprecated: content schema will return Error format and not an empty MergeResult\n',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MergeResultSchema)) },
          },
        },
        '412': {
          description: 'precondition failed',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ repository: Type.String(), pull_request: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
