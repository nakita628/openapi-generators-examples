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
          'application/json': { schema: resolver(PostCommentForPullRequestOutputSchema) },
        },
      },
      '480': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': { schema: resolver(PullRequestDoesNotExistExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidPullRequestIdException',
        content: { 'application/json': { schema: resolver(InvalidPullRequestIdExceptionSchema) } },
      },
      '482': {
        description: 'PullRequestIdRequiredException',
        content: { 'application/json': { schema: resolver(PullRequestIdRequiredExceptionSchema) } },
      },
      '483': {
        description: 'RepositoryNotAssociatedWithPullRequestException',
        content: {
          'application/json': {
            schema: resolver(RepositoryNotAssociatedWithPullRequestExceptionSchema),
          },
        },
      },
      '484': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '485': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '486': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '487': {
        description: 'ClientRequestTokenRequiredException',
        content: {
          'application/json': { schema: resolver(ClientRequestTokenRequiredExceptionSchema) },
        },
      },
      '488': {
        description: 'InvalidClientRequestTokenException',
        content: {
          'application/json': { schema: resolver(InvalidClientRequestTokenExceptionSchema) },
        },
      },
      '489': {
        description: 'IdempotencyParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotencyParameterMismatchExceptionSchema) },
        },
      },
      '490': {
        description: 'CommentContentRequiredException',
        content: {
          'application/json': { schema: resolver(CommentContentRequiredExceptionSchema) },
        },
      },
      '491': {
        description: 'CommentContentSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(CommentContentSizeLimitExceededExceptionSchema) },
        },
      },
      '492': {
        description: 'InvalidFileLocationException',
        content: { 'application/json': { schema: resolver(InvalidFileLocationExceptionSchema) } },
      },
      '493': {
        description: 'InvalidRelativeFileVersionEnumException',
        content: {
          'application/json': { schema: resolver(InvalidRelativeFileVersionEnumExceptionSchema) },
        },
      },
      '494': {
        description: 'PathRequiredException',
        content: { 'application/json': { schema: resolver(PathRequiredExceptionSchema) } },
      },
      '495': {
        description: 'InvalidFilePositionException',
        content: { 'application/json': { schema: resolver(InvalidFilePositionExceptionSchema) } },
      },
      '496': {
        description: 'CommitIdRequiredException',
        content: { 'application/json': { schema: resolver(CommitIdRequiredExceptionSchema) } },
      },
      '497': {
        description: 'InvalidCommitIdException',
        content: { 'application/json': { schema: resolver(InvalidCommitIdExceptionSchema) } },
      },
      '498': {
        description: 'BeforeCommitIdAndAfterCommitIdAreSameException',
        content: {
          'application/json': {
            schema: resolver(BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema),
          },
        },
      },
      '499': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '500': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '501': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '502': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '503': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
      '504': {
        description: 'CommitDoesNotExistException',
        content: { 'application/json': { schema: resolver(CommitDoesNotExistExceptionSchema) } },
      },
      '505': {
        description: 'InvalidPathException',
        content: { 'application/json': { schema: resolver(InvalidPathExceptionSchema) } },
      },
      '506': {
        description: 'PathDoesNotExistException',
        content: { 'application/json': { schema: resolver(PathDoesNotExistExceptionSchema) } },
      },
      '507': {
        description: 'PathRequiredException',
        content: { 'application/json': { schema: resolver(PathRequiredExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeCommit_20150413.PostCommentForPullRequest'),
    }),
  ),
  validator('json', PostCommentForPullRequestInputSchema),
  (c) => { throw new Error('Not implemented') },
)
