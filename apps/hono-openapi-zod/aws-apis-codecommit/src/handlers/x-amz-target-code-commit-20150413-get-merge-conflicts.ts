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
  MergeOptionRequiredExceptionSchema,
  InvalidMergeOptionExceptionSchema,
  InvalidContinuationTokenExceptionSchema,
  CommitRequiredExceptionSchema,
  CommitDoesNotExistExceptionSchema,
  InvalidCommitExceptionSchema,
  TipsDivergenceExceededExceptionSchema,
  InvalidMaxConflictFilesExceptionSchema,
  InvalidConflictDetailLevelExceptionSchema,
  InvalidConflictResolutionStrategyExceptionSchema,
  MaximumFileContentToLoadExceededExceptionSchema,
  MaximumItemsToCompareExceededExceptionSchema,
  GetMergeConflictsOutputSchema,
  GetMergeConflictsInputSchema,
  InvalidDestinationCommitSpecifierExceptionSchema,
  InvalidSourceCommitSpecifierExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetMergeConflictsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts',
  describeRoute({
    operationId: 'GetMergeConflicts',
    description:
      'Returns information about merge conflicts between the before and after commit IDs for a pull request in a repository.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetMergeConflictsOutputSchema) } },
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
        description: 'MergeOptionRequiredException',
        content: { 'application/json': { schema: resolver(MergeOptionRequiredExceptionSchema) } },
      },
      '484': {
        description: 'InvalidMergeOptionException',
        content: { 'application/json': { schema: resolver(InvalidMergeOptionExceptionSchema) } },
      },
      '485': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': { schema: resolver(InvalidContinuationTokenExceptionSchema) },
        },
      },
      '486': {
        description: 'CommitRequiredException',
        content: { 'application/json': { schema: resolver(CommitRequiredExceptionSchema) } },
      },
      '487': {
        description: 'CommitDoesNotExistException',
        content: { 'application/json': { schema: resolver(CommitDoesNotExistExceptionSchema) } },
      },
      '488': {
        description: 'InvalidCommitException',
        content: { 'application/json': { schema: resolver(InvalidCommitExceptionSchema) } },
      },
      '489': {
        description: 'TipsDivergenceExceededException',
        content: {
          'application/json': { schema: resolver(TipsDivergenceExceededExceptionSchema) },
        },
      },
      '490': {
        description: 'InvalidMaxConflictFilesException',
        content: {
          'application/json': { schema: resolver(InvalidMaxConflictFilesExceptionSchema) },
        },
      },
      '491': {
        description: 'InvalidConflictDetailLevelException',
        content: {
          'application/json': { schema: resolver(InvalidConflictDetailLevelExceptionSchema) },
        },
      },
      '492': {
        description: 'InvalidDestinationCommitSpecifierException',
        content: {
          'application/json': {
            schema: resolver(InvalidDestinationCommitSpecifierExceptionSchema),
          },
        },
      },
      '493': {
        description: 'InvalidSourceCommitSpecifierException',
        content: {
          'application/json': { schema: resolver(InvalidSourceCommitSpecifierExceptionSchema) },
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
        description: 'MaximumFileContentToLoadExceededException',
        content: {
          'application/json': { schema: resolver(MaximumFileContentToLoadExceededExceptionSchema) },
        },
      },
      '496': {
        description: 'MaximumItemsToCompareExceededException',
        content: {
          'application/json': { schema: resolver(MaximumItemsToCompareExceededExceptionSchema) },
        },
      },
      '497': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '498': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '499': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '500': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '501': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({
      maxConflictFiles: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  ),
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
      'x-amz-target': z.literal('CodeCommit_20150413.GetMergeConflicts'),
    }),
  ),
  validator('json', GetMergeConflictsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
