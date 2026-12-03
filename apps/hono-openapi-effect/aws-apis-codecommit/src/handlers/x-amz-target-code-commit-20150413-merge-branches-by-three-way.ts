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
  CommitRequiredExceptionSchema,
  CommitDoesNotExistExceptionSchema,
  InvalidCommitExceptionSchema,
  TipsDivergenceExceededExceptionSchema,
  InvalidConflictDetailLevelExceptionSchema,
  InvalidConflictResolutionStrategyExceptionSchema,
  MaximumFileContentToLoadExceededExceptionSchema,
  MaximumItemsToCompareExceededExceptionSchema,
  BranchNameRequiredExceptionSchema,
  InvalidBranchNameExceptionSchema,
  BranchDoesNotExistExceptionSchema,
  BranchNameIsTagNameExceptionSchema,
  PathRequiredExceptionSchema,
  InvalidPathExceptionSchema,
  FileContentSizeLimitExceededExceptionSchema,
  FolderContentSizeLimitExceededExceptionSchema,
  FileModeRequiredExceptionSchema,
  InvalidFileModeExceptionSchema,
  NameLengthExceededExceptionSchema,
  InvalidEmailExceptionSchema,
  CommitMessageLengthExceededExceptionSchema,
  InvalidConflictResolutionExceptionSchema,
  ManualMergeRequiredExceptionSchema,
  MaximumConflictResolutionEntriesExceededExceptionSchema,
  MultipleConflictResolutionEntriesExceptionSchema,
  ReplacementTypeRequiredExceptionSchema,
  InvalidReplacementTypeExceptionSchema,
  ReplacementContentRequiredExceptionSchema,
  InvalidReplacementContentExceptionSchema,
  ConcurrentReferenceUpdateExceptionSchema,
  InvalidTargetBranchExceptionSchema,
  MergeBranchesByThreeWayOutputSchema,
  MergeBranchesByThreeWayInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413MergeBranchesByThreeWayHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay',
  describeRoute({
    operationId: 'MergeBranchesByThreeWay',
    description: 'Merges two specified branches using the three-way merge strategy.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MergeBranchesByThreeWayOutputSchema)),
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
        description: 'InvalidTargetBranchException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTargetBranchExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidBranchNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidBranchNameExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'BranchNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BranchNameRequiredExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'BranchNameIsTagNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BranchNameIsTagNameExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'BranchDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BranchDoesNotExistExceptionSchema)),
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
        description: 'ConcurrentReferenceUpdateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentReferenceUpdateExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'InvalidConflictDetailLevelException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidConflictDetailLevelExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'InvalidConflictResolutionStrategyException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidConflictResolutionStrategyExceptionSchema),
            ),
          },
        },
      },
      '496': {
        description: 'InvalidConflictResolutionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidConflictResolutionExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'MaximumConflictResolutionEntriesExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaximumConflictResolutionEntriesExceededExceptionSchema),
            ),
          },
        },
      },
      '498': {
        description: 'MultipleConflictResolutionEntriesException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MultipleConflictResolutionEntriesExceptionSchema),
            ),
          },
        },
      },
      '499': {
        description: 'ReplacementTypeRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReplacementTypeRequiredExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'InvalidReplacementTypeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidReplacementTypeExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'ReplacementContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReplacementContentRequiredExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'InvalidReplacementContentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidReplacementContentExceptionSchema)),
          },
        },
      },
      '503': {
        description: 'PathRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PathRequiredExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'InvalidPathException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPathExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'FileContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(FileContentSizeLimitExceededExceptionSchema),
            ),
          },
        },
      },
      '506': {
        description: 'FolderContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(FolderContentSizeLimitExceededExceptionSchema),
            ),
          },
        },
      },
      '507': {
        description: 'MaximumFileContentToLoadExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaximumFileContentToLoadExceededExceptionSchema),
            ),
          },
        },
      },
      '508': {
        description: 'MaximumItemsToCompareExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaximumItemsToCompareExceededExceptionSchema),
            ),
          },
        },
      },
      '509': {
        description: 'FileModeRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FileModeRequiredExceptionSchema)),
          },
        },
      },
      '510': {
        description: 'InvalidFileModeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidFileModeExceptionSchema)),
          },
        },
      },
      '511': {
        description: 'NameLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NameLengthExceededExceptionSchema)),
          },
        },
      },
      '512': {
        description: 'InvalidEmailException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidEmailExceptionSchema)),
          },
        },
      },
      '513': {
        description: 'CommitMessageLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitMessageLengthExceededExceptionSchema)),
          },
        },
      },
      '514': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '515': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '516': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '517': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '518': {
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.MergeBranchesByThreeWay'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(MergeBranchesByThreeWayInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
