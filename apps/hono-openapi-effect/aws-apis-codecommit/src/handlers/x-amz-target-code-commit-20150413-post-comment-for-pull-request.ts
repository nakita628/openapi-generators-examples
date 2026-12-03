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
  CommitDoesNotExistExceptionSchema,
  CommitIdRequiredExceptionSchema,
  InvalidCommitIdExceptionSchema,
  PathRequiredExceptionSchema,
  InvalidPathExceptionSchema,
  ClientRequestTokenRequiredExceptionSchema,
  InvalidClientRequestTokenExceptionSchema,
  IdempotencyParameterMismatchExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  RepositoryNotAssociatedWithPullRequestExceptionSchema,
  PathDoesNotExistExceptionSchema,
  CommentContentRequiredExceptionSchema,
  CommentContentSizeLimitExceededExceptionSchema,
  InvalidFileLocationExceptionSchema,
  InvalidRelativeFileVersionEnumExceptionSchema,
  InvalidFilePositionExceptionSchema,
  BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema,
  PostCommentForPullRequestOutputSchema,
  PostCommentForPullRequestInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413PostCommentForPullRequestHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest',
  describeRoute({
    operationId: 'PostCommentForPullRequest',
    description: 'Posts a comment on a pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PostCommentForPullRequestOutputSchema)),
          },
        },
      },
      '480': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidPullRequestIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PullRequestIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestIdRequiredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'RepositoryNotAssociatedWithPullRequestException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RepositoryNotAssociatedWithPullRequestExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ClientRequestTokenRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientRequestTokenRequiredExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidClientRequestTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidClientRequestTokenExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'IdempotencyParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(IdempotencyParameterMismatchExceptionSchema),
            ),
          },
        },
      },
      '490': {
        description: 'CommentContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommentContentRequiredExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'CommentContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(CommentContentSizeLimitExceededExceptionSchema),
            ),
          },
        },
      },
      '492': {
        description: 'InvalidFileLocationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidFileLocationExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidRelativeFileVersionEnumException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidRelativeFileVersionEnumExceptionSchema),
            ),
          },
        },
      },
      '494': {
        description: 'PathRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PathRequiredExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'InvalidFilePositionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidFilePositionExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'CommitIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitIdRequiredExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'InvalidCommitIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommitIdExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'BeforeCommitIdAndAfterCommitIdAreSameException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema),
            ),
          },
        },
      },
      '499': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '500': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '503': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'CommitDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitDoesNotExistExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'InvalidPathException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPathExceptionSchema)),
          },
        },
      },
      '506': {
        description: 'PathDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PathDoesNotExistExceptionSchema)),
          },
        },
      },
      '507': {
        description: 'PathRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PathRequiredExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.PostCommentForPullRequest'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PostCommentForPullRequestInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
