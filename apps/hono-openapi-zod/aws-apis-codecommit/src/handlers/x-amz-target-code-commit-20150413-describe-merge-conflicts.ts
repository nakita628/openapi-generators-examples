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
  InvalidMaxMergeHunksExceptionSchema,
  InvalidConflictDetailLevelExceptionSchema,
  InvalidConflictResolutionStrategyExceptionSchema,
  MaximumFileContentToLoadExceededExceptionSchema,
  MaximumItemsToCompareExceededExceptionSchema,
  PathRequiredExceptionSchema,
  InvalidPathExceptionSchema,
  FileDoesNotExistExceptionSchema,
  DescribeMergeConflictsOutputSchema,
  DescribeMergeConflictsInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413DescribeMergeConflictsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts',
  describeRoute({
    operationId: 'DescribeMergeConflicts',
    description:
      'Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy. If the merge option for the attempted merge is specified as FAST_FORWARD_MERGE, an exception is thrown.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeMergeConflictsOutputSchema) } },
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
        description: 'PathRequiredException',
        content: { 'application/json': { schema: resolver(PathRequiredExceptionSchema) } },
      },
      '491': {
        description: 'InvalidPathException',
        content: { 'application/json': { schema: resolver(InvalidPathExceptionSchema) } },
      },
      '492': {
        description: 'FileDoesNotExistException',
        content: { 'application/json': { schema: resolver(FileDoesNotExistExceptionSchema) } },
      },
      '493': {
        description: 'InvalidMaxMergeHunksException',
        content: { 'application/json': { schema: resolver(InvalidMaxMergeHunksExceptionSchema) } },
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
        description: 'MaximumFileContentToLoadExceededException',
        content: {
          'application/json': { schema: resolver(MaximumFileContentToLoadExceededExceptionSchema) },
        },
      },
      '497': {
        description: 'MaximumItemsToCompareExceededException',
        content: {
          'application/json': { schema: resolver(MaximumItemsToCompareExceededExceptionSchema) },
        },
      },
      '498': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '499': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '500': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '501': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '502': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxMergeHunks: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('CodeCommit_20150413.DescribeMergeConflicts'),
    }),
  ),
  validator('json', DescribeMergeConflictsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
