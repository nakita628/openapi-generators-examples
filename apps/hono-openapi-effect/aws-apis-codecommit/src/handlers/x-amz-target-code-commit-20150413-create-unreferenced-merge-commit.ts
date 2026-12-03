import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(CreateUnreferencedMergeCommitOutputSchema)),
          },
        },
      },
      '480': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'TipsDivergenceExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TipsDivergenceExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'CommitRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidCommitException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommitExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'CommitDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitDoesNotExistExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'MergeOptionRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MergeOptionRequiredExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidMergeOptionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidMergeOptionExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidConflictDetailLevelException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidConflictDetailLevelExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidConflictResolutionStrategyException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidConflictResolutionStrategyExceptionSchema),
            ),
          },
        },
      },
      '491': {
        description: 'InvalidConflictResolutionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidConflictResolutionExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'ManualMergeRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ManualMergeRequiredExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'MaximumConflictResolutionEntriesExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaximumConflictResolutionEntriesExceededExceptionSchema),
            ),
          },
        },
      },
      '494': {
        description: 'MultipleConflictResolutionEntriesException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MultipleConflictResolutionEntriesExceptionSchema),
            ),
          },
        },
      },
      '495': {
        description: 'ReplacementTypeRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReplacementTypeRequiredExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'InvalidReplacementTypeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidReplacementTypeExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'ReplacementContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReplacementContentRequiredExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'InvalidReplacementContentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidReplacementContentExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'PathRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PathRequiredExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'InvalidPathException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPathExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'FileContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(FileContentSizeLimitExceededExceptionSchema),
            ),
          },
        },
      },
      '502': {
        description: 'FolderContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(FolderContentSizeLimitExceededExceptionSchema),
            ),
          },
        },
      },
      '503': {
        description: 'MaximumFileContentToLoadExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaximumFileContentToLoadExceededExceptionSchema),
            ),
          },
        },
      },
      '504': {
        description: 'MaximumItemsToCompareExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaximumItemsToCompareExceededExceptionSchema),
            ),
          },
        },
      },
      '505': {
        description: 'ConcurrentReferenceUpdateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentReferenceUpdateExceptionSchema)),
          },
        },
      },
      '506': {
        description: 'FileModeRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FileModeRequiredExceptionSchema)),
          },
        },
      },
      '507': {
        description: 'InvalidFileModeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidFileModeExceptionSchema)),
          },
        },
      },
      '508': {
        description: 'NameLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NameLengthExceededExceptionSchema)),
          },
        },
      },
      '509': {
        description: 'InvalidEmailException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidEmailExceptionSchema)),
          },
        },
      },
      '510': {
        description: 'CommitMessageLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitMessageLengthExceededExceptionSchema)),
          },
        },
      },
      '511': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '512': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '513': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '514': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '515': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('CodeCommit_20150413.CreateUnreferencedMergeCommit'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateUnreferencedMergeCommitInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
