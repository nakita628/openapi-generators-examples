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
  InvalidContinuationTokenExceptionSchema,
  CommitDoesNotExistExceptionSchema,
  CommitIdRequiredExceptionSchema,
  InvalidCommitIdExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  GetCommentsForPullRequestOutputSchema,
  GetCommentsForPullRequestInputSchema,
  RepositoryNotAssociatedWithPullRequestExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetCommentsForPullRequestHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest',
  describeRoute({
    operationId: 'GetCommentsForPullRequest',
    description:
      '<p>Returns comments made on a pull request.</p> <note> <p>Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetCommentsForPullRequestOutputSchema)),
          },
        },
      },
      '480': {
        description: 'PullRequestIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestIdRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidPullRequestIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'CommitIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitIdRequiredExceptionSchema)),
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
        description: 'CommitDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitDoesNotExistExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidMaxResultsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidMaxResultsExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidContinuationTokenExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'RepositoryNotAssociatedWithPullRequestException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RepositoryNotAssociatedWithPullRequestExceptionSchema),
            ),
          },
        },
      },
      '492': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '493': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '496': {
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
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.GetCommentsForPullRequest'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetCommentsForPullRequestInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
