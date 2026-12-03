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
  MergePullRequestByThreeWayOutputSchema,
  MergePullRequestByThreeWayInputSchema,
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

export const xAmzTargetCodeCommit20150413MergePullRequestByThreeWayHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay',
  describeRoute({
    operationId: 'MergePullRequestByThreeWay',
    description:
      'Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the three-way merge strategy. If the merge is successful, it closes the pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MergePullRequestByThreeWayOutputSchema)),
          },
        },
      },
      '480': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestAlreadyClosedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PullRequestIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestIdRequiredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidPullRequestIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidCommitIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidCommitIdExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ManualMergeRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ManualMergeRequiredExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'TipOfSourceReferenceIsDifferentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TipOfSourceReferenceIsDifferentExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'TipsDivergenceExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TipsDivergenceExceededExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'NameLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NameLengthExceededExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidEmailException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidEmailExceptionSchema)) },
        },
      },
      '490': {
        description: 'CommitMessageLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitMessageLengthExceededExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'InvalidConflictDetailLevelException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidConflictDetailLevelExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidConflictResolutionStrategyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidConflictResolutionStrategyExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidConflictResolutionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidConflictResolutionExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'ReplacementTypeRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReplacementTypeRequiredExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'InvalidReplacementTypeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidReplacementTypeExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'MultipleConflictResolutionEntriesException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MultipleConflictResolutionEntriesExceptionSchema)),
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
        description: 'MaximumConflictResolutionEntriesExceededException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(MaximumConflictResolutionEntriesExceededExceptionSchema),
            ),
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
        description: 'InvalidFileModeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidFileModeExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'InvalidReplacementContentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidReplacementContentExceptionSchema)),
          },
        },
      },
      '503': {
        description: 'FileContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileContentSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'FolderContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FolderContentSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'MaximumFileContentToLoadExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaximumFileContentToLoadExceededExceptionSchema)),
          },
        },
      },
      '506': {
        description: 'MaximumItemsToCompareExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaximumItemsToCompareExceededExceptionSchema)),
          },
        },
      },
      '507': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
          },
        },
      },
      '508': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '509': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '510': {
        description: 'RepositoryNotAssociatedWithPullRequestException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(RepositoryNotAssociatedWithPullRequestExceptionSchema),
            ),
          },
        },
      },
      '511': {
        description: 'ConcurrentReferenceUpdateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentReferenceUpdateExceptionSchema)),
          },
        },
      },
      '512': {
        description: 'PullRequestApprovalRulesNotSatisfiedException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(PullRequestApprovalRulesNotSatisfiedExceptionSchema),
            ),
          },
        },
      },
      '513': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
          },
        },
      },
      '514': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '515': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '516': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '517': {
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.MergePullRequestByThreeWay'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(MergePullRequestByThreeWayInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
