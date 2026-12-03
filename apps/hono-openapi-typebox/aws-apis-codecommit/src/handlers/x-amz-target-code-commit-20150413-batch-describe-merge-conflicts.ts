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
            schema: resolver(toStandardSchemaV1(BatchDescribeMergeConflictsOutputSchema)),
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
        description: 'MergeOptionRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MergeOptionRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidMergeOptionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidMergeOptionExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidContinuationTokenExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'CommitRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitRequiredExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'CommitDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitDoesNotExistExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidCommitException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidCommitExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'TipsDivergenceExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TipsDivergenceExceededExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidMaxConflictFilesException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidMaxConflictFilesExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'InvalidMaxMergeHunksException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidMaxMergeHunksExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidConflictDetailLevelException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidConflictDetailLevelExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidConflictResolutionStrategyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidConflictResolutionStrategyExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'MaximumFileContentToLoadExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaximumFileContentToLoadExceededExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'MaximumItemsToCompareExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaximumItemsToCompareExceededExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '500': {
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.BatchDescribeMergeConflicts'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(BatchDescribeMergeConflictsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
