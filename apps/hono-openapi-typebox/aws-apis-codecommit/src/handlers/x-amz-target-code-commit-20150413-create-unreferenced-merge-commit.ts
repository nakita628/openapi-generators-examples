import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  MergeOptionRequiredExceptionSchema,
  InvalidMergeOptionExceptionSchema,
  CommitRequiredExceptionSchema,
  CommitDoesNotExistExceptionSchema,
  InvalidCommitExceptionSchema,
  TipsDivergenceExceededExceptionSchema,
  InvalidConflictDetailLevelExceptionSchema,
  InvalidConflictResolutionStrategyExceptionSchema,
  MaximumFileContentToLoadExceededExceptionSchema,
  MaximumItemsToCompareExceededExceptionSchema,
  PathRequiredExceptionSchema,
  InvalidPathExceptionSchema,
  FileContentSizeLimitExceededExceptionSchema,
  FolderContentSizeLimitExceededExceptionSchema,
  FileModeRequiredExceptionSchema,
  InvalidFileModeExceptionSchema,
  NameLengthExceededExceptionSchema,
  InvalidEmailExceptionSchema,
  CommitMessageLengthExceededExceptionSchema,
  CreateUnreferencedMergeCommitOutputSchema,
  CreateUnreferencedMergeCommitInputSchema,
  InvalidConflictResolutionExceptionSchema,
  ManualMergeRequiredExceptionSchema,
  MaximumConflictResolutionEntriesExceededExceptionSchema,
  MultipleConflictResolutionEntriesExceptionSchema,
  ReplacementTypeRequiredExceptionSchema,
  InvalidReplacementTypeExceptionSchema,
  ReplacementContentRequiredExceptionSchema,
  InvalidReplacementContentExceptionSchema,
  ConcurrentReferenceUpdateExceptionSchema,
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

export const xAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit',
  describeRoute({
    operationId: 'CreateUnreferencedMergeCommit',
    description:
      '<p>Creates an unreferenced commit that represents the result of merging two branches using a specified merge strategy. This can help you determine the outcome of a potential merge. This API cannot be used with the fast-forward merge strategy because that strategy does not create a merge commit.</p> <note> <p>This unreferenced merge commit can only be accessed using the GetCommit API or through git commands such as git fetch. To retrieve this commit, you must specify its commit ID or otherwise reference it.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateUnreferencedMergeCommitOutputSchema)),
          },
        },
      },
      '480': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'TipsDivergenceExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TipsDivergenceExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'CommitRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidCommitException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidCommitExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'CommitDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitDoesNotExistExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'MergeOptionRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MergeOptionRequiredExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidMergeOptionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidMergeOptionExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidConflictDetailLevelException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidConflictDetailLevelExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidConflictResolutionStrategyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidConflictResolutionStrategyExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'InvalidConflictResolutionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidConflictResolutionExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'ManualMergeRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ManualMergeRequiredExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'MaximumConflictResolutionEntriesExceededException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(MaximumConflictResolutionEntriesExceededExceptionSchema),
            ),
          },
        },
      },
      '494': {
        description: 'MultipleConflictResolutionEntriesException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MultipleConflictResolutionEntriesExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'ReplacementTypeRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReplacementTypeRequiredExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'InvalidReplacementTypeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidReplacementTypeExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'ReplacementContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReplacementContentRequiredExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'InvalidReplacementContentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidReplacementContentExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'PathRequiredException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PathRequiredExceptionSchema)) },
        },
      },
      '500': {
        description: 'InvalidPathException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidPathExceptionSchema)) },
        },
      },
      '501': {
        description: 'FileContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileContentSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'FolderContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FolderContentSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '503': {
        description: 'MaximumFileContentToLoadExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaximumFileContentToLoadExceededExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'MaximumItemsToCompareExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaximumItemsToCompareExceededExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'ConcurrentReferenceUpdateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentReferenceUpdateExceptionSchema)),
          },
        },
      },
      '506': {
        description: 'FileModeRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileModeRequiredExceptionSchema)),
          },
        },
      },
      '507': {
        description: 'InvalidFileModeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidFileModeExceptionSchema)),
          },
        },
      },
      '508': {
        description: 'NameLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NameLengthExceededExceptionSchema)),
          },
        },
      },
      '509': {
        description: 'InvalidEmailException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidEmailExceptionSchema)) },
        },
      },
      '510': {
        description: 'CommitMessageLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitMessageLengthExceededExceptionSchema)),
          },
        },
      },
      '511': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
          },
        },
      },
      '512': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '513': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '514': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '515': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('CodeCommit_20150413.CreateUnreferencedMergeCommit'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateUnreferencedMergeCommitInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
