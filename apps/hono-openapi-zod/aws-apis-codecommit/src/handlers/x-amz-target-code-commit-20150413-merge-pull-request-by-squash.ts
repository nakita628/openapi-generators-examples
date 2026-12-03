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
  TipsDivergenceExceededExceptionSchema,
  InvalidConflictDetailLevelExceptionSchema,
  InvalidConflictResolutionStrategyExceptionSchema,
  MaximumFileContentToLoadExceededExceptionSchema,
  MaximumItemsToCompareExceededExceptionSchema,
  InvalidCommitIdExceptionSchema,
  PathRequiredExceptionSchema,
  InvalidPathExceptionSchema,
  FileContentSizeLimitExceededExceptionSchema,
  FolderContentSizeLimitExceededExceptionSchema,
  InvalidFileModeExceptionSchema,
  NameLengthExceededExceptionSchema,
  InvalidEmailExceptionSchema,
  CommitMessageLengthExceededExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  InvalidConflictResolutionExceptionSchema,
  ManualMergeRequiredExceptionSchema,
  MaximumConflictResolutionEntriesExceededExceptionSchema,
  MultipleConflictResolutionEntriesExceptionSchema,
  ReplacementTypeRequiredExceptionSchema,
  InvalidReplacementTypeExceptionSchema,
  ReplacementContentRequiredExceptionSchema,
  InvalidReplacementContentExceptionSchema,
  ConcurrentReferenceUpdateExceptionSchema,
  RepositoryNotAssociatedWithPullRequestExceptionSchema,
  TipOfSourceReferenceIsDifferentExceptionSchema,
  PullRequestApprovalRulesNotSatisfiedExceptionSchema,
  MergePullRequestBySquashOutputSchema,
  MergePullRequestBySquashInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413MergePullRequestBySquashHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash',
  describeRoute({
    operationId: 'MergePullRequestBySquash',
    description:
      'Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the squash merge strategy. If the merge is successful, it closes the pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(MergePullRequestBySquashOutputSchema) } },
      },
      '480': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': { schema: resolver(PullRequestAlreadyClosedExceptionSchema) },
        },
      },
      '481': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': { schema: resolver(PullRequestDoesNotExistExceptionSchema) },
        },
      },
      '482': {
        description: 'PullRequestIdRequiredException',
        content: { 'application/json': { schema: resolver(PullRequestIdRequiredExceptionSchema) } },
      },
      '483': {
        description: 'InvalidPullRequestIdException',
        content: { 'application/json': { schema: resolver(InvalidPullRequestIdExceptionSchema) } },
      },
      '484': {
        description: 'InvalidCommitIdException',
        content: { 'application/json': { schema: resolver(InvalidCommitIdExceptionSchema) } },
      },
      '485': {
        description: 'ManualMergeRequiredException',
        content: { 'application/json': { schema: resolver(ManualMergeRequiredExceptionSchema) } },
      },
      '486': {
        description: 'TipOfSourceReferenceIsDifferentException',
        content: {
          'application/json': { schema: resolver(TipOfSourceReferenceIsDifferentExceptionSchema) },
        },
      },
      '487': {
        description: 'TipsDivergenceExceededException',
        content: {
          'application/json': { schema: resolver(TipsDivergenceExceededExceptionSchema) },
        },
      },
      '488': {
        description: 'NameLengthExceededException',
        content: { 'application/json': { schema: resolver(NameLengthExceededExceptionSchema) } },
      },
      '489': {
        description: 'InvalidEmailException',
        content: { 'application/json': { schema: resolver(InvalidEmailExceptionSchema) } },
      },
      '490': {
        description: 'CommitMessageLengthExceededException',
        content: {
          'application/json': { schema: resolver(CommitMessageLengthExceededExceptionSchema) },
        },
      },
      '491': {
        description: 'InvalidConflictDetailLevelException',
        content: {
          'application/json': { schema: resolver(InvalidConflictDetailLevelExceptionSchema) },
        },
      },
      '492': {
        description: 'InvalidConflictResolutionStrategyException',
        content: {
          'application/json': {
            schema: resolver(InvalidConflictResolutionStrategyExceptionSchema),
          },
        },
      },
      '493': {
        description: 'InvalidConflictResolutionException',
        content: {
          'application/json': { schema: resolver(InvalidConflictResolutionExceptionSchema) },
        },
      },
      '494': {
        description: 'ReplacementTypeRequiredException',
        content: {
          'application/json': { schema: resolver(ReplacementTypeRequiredExceptionSchema) },
        },
      },
      '495': {
        description: 'InvalidReplacementTypeException',
        content: {
          'application/json': { schema: resolver(InvalidReplacementTypeExceptionSchema) },
        },
      },
      '496': {
        description: 'MultipleConflictResolutionEntriesException',
        content: {
          'application/json': {
            schema: resolver(MultipleConflictResolutionEntriesExceptionSchema),
          },
        },
      },
      '497': {
        description: 'ReplacementContentRequiredException',
        content: {
          'application/json': { schema: resolver(ReplacementContentRequiredExceptionSchema) },
        },
      },
      '498': {
        description: 'MaximumConflictResolutionEntriesExceededException',
        content: {
          'application/json': {
            schema: resolver(MaximumConflictResolutionEntriesExceededExceptionSchema),
          },
        },
      },
      '499': {
        description: 'ConcurrentReferenceUpdateException',
        content: {
          'application/json': { schema: resolver(ConcurrentReferenceUpdateExceptionSchema) },
        },
      },
      '500': {
        description: 'PathRequiredException',
        content: { 'application/json': { schema: resolver(PathRequiredExceptionSchema) } },
      },
      '501': {
        description: 'InvalidPathException',
        content: { 'application/json': { schema: resolver(InvalidPathExceptionSchema) } },
      },
      '502': {
        description: 'InvalidFileModeException',
        content: { 'application/json': { schema: resolver(InvalidFileModeExceptionSchema) } },
      },
      '503': {
        description: 'InvalidReplacementContentException',
        content: {
          'application/json': { schema: resolver(InvalidReplacementContentExceptionSchema) },
        },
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
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '509': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '510': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '511': {
        description: 'RepositoryNotAssociatedWithPullRequestException',
        content: {
          'application/json': {
            schema: resolver(RepositoryNotAssociatedWithPullRequestExceptionSchema),
          },
        },
      },
      '512': {
        description: 'PullRequestApprovalRulesNotSatisfiedException',
        content: {
          'application/json': {
            schema: resolver(PullRequestApprovalRulesNotSatisfiedExceptionSchema),
          },
        },
      },
      '513': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '514': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '515': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '516': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '517': {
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
      'x-amz-target': z.literal('CodeCommit_20150413.MergePullRequestBySquash'),
    }),
  ),
  validator('json', MergePullRequestBySquashInputSchema),
  (c) => { throw new Error('Not implemented') },
)
