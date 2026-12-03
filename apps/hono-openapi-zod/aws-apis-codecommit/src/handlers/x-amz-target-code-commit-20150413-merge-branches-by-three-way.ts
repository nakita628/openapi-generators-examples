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
        content: { 'application/json': { schema: resolver(MergeBranchesByThreeWayOutputSchema) } },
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
        description: 'ConcurrentReferenceUpdateException',
        content: {
          'application/json': { schema: resolver(ConcurrentReferenceUpdateExceptionSchema) },
        },
      },
      '494': {
        description: 'InvalidConflictDetailLevelException',
        content: {
          'application/json': { schema: resolver(InvalidConflictDetailLevelExceptionSchema) },
        },
      },
      '495': {
        description: 'InvalidConflictResolutionStrategyException',
        content: {
          'application/json': {
            schema: resolver(InvalidConflictResolutionStrategyExceptionSchema),
          },
        },
      },
      '496': {
        description: 'InvalidConflictResolutionException',
        content: {
          'application/json': { schema: resolver(InvalidConflictResolutionExceptionSchema) },
        },
      },
      '497': {
        description: 'MaximumConflictResolutionEntriesExceededException',
        content: {
          'application/json': {
            schema: resolver(MaximumConflictResolutionEntriesExceededExceptionSchema),
          },
        },
      },
      '498': {
        description: 'MultipleConflictResolutionEntriesException',
        content: {
          'application/json': {
            schema: resolver(MultipleConflictResolutionEntriesExceptionSchema),
          },
        },
      },
      '499': {
        description: 'ReplacementTypeRequiredException',
        content: {
          'application/json': { schema: resolver(ReplacementTypeRequiredExceptionSchema) },
        },
      },
      '500': {
        description: 'InvalidReplacementTypeException',
        content: {
          'application/json': { schema: resolver(InvalidReplacementTypeExceptionSchema) },
        },
      },
      '501': {
        description: 'ReplacementContentRequiredException',
        content: {
          'application/json': { schema: resolver(ReplacementContentRequiredExceptionSchema) },
        },
      },
      '502': {
        description: 'InvalidReplacementContentException',
        content: {
          'application/json': { schema: resolver(InvalidReplacementContentExceptionSchema) },
        },
      },
      '503': {
        description: 'PathRequiredException',
        content: { 'application/json': { schema: resolver(PathRequiredExceptionSchema) } },
      },
      '504': {
        description: 'InvalidPathException',
        content: { 'application/json': { schema: resolver(InvalidPathExceptionSchema) } },
      },
      '505': {
        description: 'FileContentSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(FileContentSizeLimitExceededExceptionSchema) },
        },
      },
      '506': {
        description: 'FolderContentSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(FolderContentSizeLimitExceededExceptionSchema) },
        },
      },
      '507': {
        description: 'MaximumFileContentToLoadExceededException',
        content: {
          'application/json': { schema: resolver(MaximumFileContentToLoadExceededExceptionSchema) },
        },
      },
      '508': {
        description: 'MaximumItemsToCompareExceededException',
        content: {
          'application/json': { schema: resolver(MaximumItemsToCompareExceededExceptionSchema) },
        },
      },
      '509': {
        description: 'FileModeRequiredException',
        content: { 'application/json': { schema: resolver(FileModeRequiredExceptionSchema) } },
      },
      '510': {
        description: 'InvalidFileModeException',
        content: { 'application/json': { schema: resolver(InvalidFileModeExceptionSchema) } },
      },
      '511': {
        description: 'NameLengthExceededException',
        content: { 'application/json': { schema: resolver(NameLengthExceededExceptionSchema) } },
      },
      '512': {
        description: 'InvalidEmailException',
        content: { 'application/json': { schema: resolver(InvalidEmailExceptionSchema) } },
      },
      '513': {
        description: 'CommitMessageLengthExceededException',
        content: {
          'application/json': { schema: resolver(CommitMessageLengthExceededExceptionSchema) },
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
      'x-amz-target': z.literal('CodeCommit_20150413.MergeBranchesByThreeWay'),
    }),
  ),
  validator('json', MergeBranchesByThreeWayInputSchema),
  (c) => { throw new Error('Not implemented') },
)
