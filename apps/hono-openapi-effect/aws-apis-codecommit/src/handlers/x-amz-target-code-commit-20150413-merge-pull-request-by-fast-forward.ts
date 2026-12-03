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
  InvalidCommitIdExceptionSchema,
  ReferenceDoesNotExistExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  ManualMergeRequiredExceptionSchema,
  ConcurrentReferenceUpdateExceptionSchema,
  RepositoryNotAssociatedWithPullRequestExceptionSchema,
  MergePullRequestByFastForwardOutputSchema,
  MergePullRequestByFastForwardInputSchema,
  TipOfSourceReferenceIsDifferentExceptionSchema,
  PullRequestApprovalRulesNotSatisfiedExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413MergePullRequestByFastForwardHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward',
  describeRoute({
    operationId: 'MergePullRequestByFastForward',
    description:
      'Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the fast-forward merge strategy. If the merge is successful, it closes the pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MergePullRequestByFastForwardOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ManualMergeRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ManualMergeRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestAlreadyClosedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidPullRequestIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'PullRequestIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestIdRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'TipOfSourceReferenceIsDifferentException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(TipOfSourceReferenceIsDifferentExceptionSchema),
            ),
          },
        },
      },
      '486': {
        description: 'ReferenceDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReferenceDoesNotExistExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidCommitIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommitIdExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'RepositoryNotAssociatedWithPullRequestException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RepositoryNotAssociatedWithPullRequestExceptionSchema),
            ),
          },
        },
      },
      '489': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'ConcurrentReferenceUpdateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentReferenceUpdateExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'PullRequestApprovalRulesNotSatisfiedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(PullRequestApprovalRulesNotSatisfiedExceptionSchema),
            ),
          },
        },
      },
      '494': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '495': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '498': {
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.MergePullRequestByFastForward'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(MergePullRequestByFastForwardInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
