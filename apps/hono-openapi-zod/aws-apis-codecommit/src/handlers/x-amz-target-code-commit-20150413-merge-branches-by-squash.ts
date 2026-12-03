import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  MergeBranchesBySquashOutputSchema,
  MergeBranchesBySquashInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413MergeBranchesBySquashHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash',
  describeRoute({
    operationId: 'MergeBranchesBySquash',
    description: 'Merges two branches using the squash merge strategy.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(MergeBranchesBySquashOutputSchema) } },
      },
      '480': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '482': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'TipsDivergenceExceededException',
        content: {
          'application/json': { schema: resolver(TipsDivergenceExceededExceptionSchema) },
        },
      },
      '484': {
        description: 'CommitRequiredException',
        content: { 'application/json': { schema: resolver(CommitRequiredExceptionSchema) } },
      },
      '485': {
        description: 'InvalidCommitException',
        content: { 'application/json': { schema: resolver(InvalidCommitExceptionSchema) } },
      },
      '486': {
        description: 'CommitDoesNotExistException',
        content: { 'application/json': { schema: resolver(CommitDoesNotExistExceptionSchema) } },
      },
      '487': {
        description: 'InvalidTargetBranchException',
        content: { 'application/json': { schema: resolver(InvalidTargetBranchExceptionSchema) } },
      },
      '488': {
        description: 'InvalidBranchNameException',
        content: { 'application/json': { schema: resolver(InvalidBranchNameExceptionSchema) } },
      },
      '489': {
        description: 'BranchNameRequiredException',
        content: { 'application/json': { schema: resolver(BranchNameRequiredExceptionSchema) } },
      },
      '490': {
        description: 'BranchNameIsTagNameException',
        content: { 'application/json': { schema: resolver(BranchNameIsTagNameExceptionSchema) } },
      },
      '491': {
        description: 'BranchDoesNotExistException',
        content: { 'application/json': { schema: resolver(BranchDoesNotExistExceptionSchema) } },
      },
      '492': {
        description: 'ManualMergeRequiredException',
        content: { 'application/json': { schema: resolver(ManualMergeRequiredExceptionSchema) } },
      },
      '493': {
        description: 'InvalidConflictDetailLevelException',
        content: {
          'application/json': { schema: resolver(InvalidConflictDetailLevelExceptionSchema) },
        },
      },
      '494': {
        description: 'InvalidConflictResolutionStrategyException',
        content: {
          'application/json': {
            schema: resolver(InvalidConflictResolutionStrategyExceptionSchema),
          },
        },
      },
      '495': {
        description: 'InvalidConflictResolutionException',
        content: {
          'application/json': { schema: resolver(InvalidConflictResolutionExceptionSchema) },
        },
      },
      '496': {
        description: 'MaximumConflictResolutionEntriesExceededException',
        content: {
          'application/json': {
            schema: resolver(MaximumConflictResolutionEntriesExceededExceptionSchema),
          },
        },
      },
      '497': {
        description: 'MultipleConflictResolutionEntriesException',
        content: {
          'application/json': {
            schema: resolver(MultipleConflictResolutionEntriesExceptionSchema),
          },
        },
      },
      '498': {
        description: 'ReplacementTypeRequiredException',
        content: {
          'application/json': { schema: resolver(ReplacementTypeRequiredExceptionSchema) },
        },
      },
      '499': {
        description: 'InvalidReplacementTypeException',
        content: {
          'application/json': { schema: resolver(InvalidReplacementTypeExceptionSchema) },
        },
      },
      '500': {
        description: 'ReplacementContentRequiredException',
        content: {
          'application/json': { schema: resolver(ReplacementContentRequiredExceptionSchema) },
        },
      },
      '501': {
        description: 'InvalidReplacementContentException',
        content: {
          'application/json': { schema: resolver(InvalidReplacementContentExceptionSchema) },
        },
      },
      '502': {
        description: 'PathRequiredException',
        content: { 'application/json': { schema: resolver(PathRequiredExceptionSchema) } },
      },
      '503': {
        description: 'InvalidPathException',
        content: { 'application/json': { schema: resolver(InvalidPathExceptionSchema) } },
      },
      '504': {
        description: 'FileContentSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(FileContentSizeLimitExceededExceptionSchema) },
        },
      },
      '505': {
        description: 'FolderContentSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(FolderContentSizeLimitExceededExceptionSchema) },
        },
      },
      '506': {
        description: 'MaximumFileContentToLoadExceededException',
        content: {
          'application/json': { schema: resolver(MaximumFileContentToLoadExceededExceptionSchema) },
        },
      },
      '507': {
        description: 'MaximumItemsToCompareExceededException',
        content: {
          'application/json': { schema: resolver(MaximumItemsToCompareExceededExceptionSchema) },
        },
      },
      '508': {
        description: 'FileModeRequiredException',
        content: { 'application/json': { schema: resolver(FileModeRequiredExceptionSchema) } },
      },
      '509': {
        description: 'InvalidFileModeException',
        content: { 'application/json': { schema: resolver(InvalidFileModeExceptionSchema) } },
      },
      '510': {
        description: 'NameLengthExceededException',
        content: { 'application/json': { schema: resolver(NameLengthExceededExceptionSchema) } },
      },
      '511': {
        description: 'InvalidEmailException',
        content: { 'application/json': { schema: resolver(InvalidEmailExceptionSchema) } },
      },
      '512': {
        description: 'CommitMessageLengthExceededException',
        content: {
          'application/json': { schema: resolver(CommitMessageLengthExceededExceptionSchema) },
        },
      },
      '513': {
        description: 'ConcurrentReferenceUpdateException',
        content: {
          'application/json': { schema: resolver(ConcurrentReferenceUpdateExceptionSchema) },
        },
      },
      '514': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '515': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '516': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '517': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '518': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeCommit_20150413.MergeBranchesBySquash'),
    }),
  ),
  validator('json', MergeBranchesBySquashInputSchema),
  (c) => { throw new Error('Not implemented') },
)
