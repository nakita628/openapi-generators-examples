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
  BatchDescribeMergeConflictsOutputSchema,
  BatchDescribeMergeConflictsInputSchema,
  MergeOptionRequiredExceptionSchema,
  InvalidMergeOptionExceptionSchema,
  InvalidContinuationTokenExceptionSchema,
  CommitRequiredExceptionSchema,
  CommitDoesNotExistExceptionSchema,
  InvalidCommitExceptionSchema,
  TipsDivergenceExceededExceptionSchema,
  InvalidMaxConflictFilesExceptionSchema,
  InvalidMaxMergeHunksExceptionSchema,
  InvalidConflictDetailLevelExceptionSchema,
  InvalidConflictResolutionStrategyExceptionSchema,
  MaximumFileContentToLoadExceededExceptionSchema,
  MaximumItemsToCompareExceededExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413BatchDescribeMergeConflictsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts',
  describeRoute({
    operationId: 'BatchDescribeMergeConflicts',
    description:
      'Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchDescribeMergeConflictsOutputSchema)),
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
        description: 'MergeOptionRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MergeOptionRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidMergeOptionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidMergeOptionExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidContinuationTokenExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'CommitRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitRequiredExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'CommitDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitDoesNotExistExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidCommitException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommitExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'TipsDivergenceExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TipsDivergenceExceededExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidMaxConflictFilesException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidMaxConflictFilesExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'InvalidMaxMergeHunksException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidMaxMergeHunksExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidConflictDetailLevelException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidConflictDetailLevelExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidConflictResolutionStrategyException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidConflictResolutionStrategyExceptionSchema),
            ),
          },
        },
      },
      '494': {
        description: 'MaximumFileContentToLoadExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaximumFileContentToLoadExceededExceptionSchema),
            ),
          },
        },
      },
      '495': {
        description: 'MaximumItemsToCompareExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaximumItemsToCompareExceededExceptionSchema),
            ),
          },
        },
      },
      '496': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '497': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '500': {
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.BatchDescribeMergeConflicts'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchDescribeMergeConflictsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
