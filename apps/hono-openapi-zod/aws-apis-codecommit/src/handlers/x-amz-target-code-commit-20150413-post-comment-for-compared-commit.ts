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
  PathDoesNotExistExceptionSchema,
  PostCommentForComparedCommitOutputSchema,
  PostCommentForComparedCommitInputSchema,
  CommentContentRequiredExceptionSchema,
  CommentContentSizeLimitExceededExceptionSchema,
  InvalidFileLocationExceptionSchema,
  InvalidRelativeFileVersionEnumExceptionSchema,
  InvalidFilePositionExceptionSchema,
  BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413PostCommentForComparedCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit',
  describeRoute({
    operationId: 'PostCommentForComparedCommit',
    description: 'Posts a comment on the comparison between two commits.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(PostCommentForComparedCommitOutputSchema) },
        },
      },
      '480': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '483': {
        description: 'ClientRequestTokenRequiredException',
        content: {
          'application/json': { schema: resolver(ClientRequestTokenRequiredExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidClientRequestTokenException',
        content: {
          'application/json': { schema: resolver(InvalidClientRequestTokenExceptionSchema) },
        },
      },
      '485': {
        description: 'IdempotencyParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotencyParameterMismatchExceptionSchema) },
        },
      },
      '486': {
        description: 'CommentContentRequiredException',
        content: {
          'application/json': { schema: resolver(CommentContentRequiredExceptionSchema) },
        },
      },
      '487': {
        description: 'CommentContentSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(CommentContentSizeLimitExceededExceptionSchema) },
        },
      },
      '488': {
        description: 'InvalidFileLocationException',
        content: { 'application/json': { schema: resolver(InvalidFileLocationExceptionSchema) } },
      },
      '489': {
        description: 'InvalidRelativeFileVersionEnumException',
        content: {
          'application/json': { schema: resolver(InvalidRelativeFileVersionEnumExceptionSchema) },
        },
      },
      '490': {
        description: 'PathRequiredException',
        content: { 'application/json': { schema: resolver(PathRequiredExceptionSchema) } },
      },
      '491': {
        description: 'InvalidFilePositionException',
        content: { 'application/json': { schema: resolver(InvalidFilePositionExceptionSchema) } },
      },
      '492': {
        description: 'CommitIdRequiredException',
        content: { 'application/json': { schema: resolver(CommitIdRequiredExceptionSchema) } },
      },
      '493': {
        description: 'InvalidCommitIdException',
        content: { 'application/json': { schema: resolver(InvalidCommitIdExceptionSchema) } },
      },
      '494': {
        description: 'BeforeCommitIdAndAfterCommitIdAreSameException',
        content: {
          'application/json': {
            schema: resolver(BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema),
          },
        },
      },
      '495': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '496': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '497': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '498': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '499': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
      '500': {
        description: 'CommitDoesNotExistException',
        content: { 'application/json': { schema: resolver(CommitDoesNotExistExceptionSchema) } },
      },
      '501': {
        description: 'InvalidPathException',
        content: { 'application/json': { schema: resolver(InvalidPathExceptionSchema) } },
      },
      '502': {
        description: 'PathDoesNotExistException',
        content: { 'application/json': { schema: resolver(PathDoesNotExistExceptionSchema) } },
      },
      '503': {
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
      'x-amz-target': z.literal('CodeCommit_20150413.PostCommentForComparedCommit'),
    }),
  ),
  validator('json', PostCommentForComparedCommitInputSchema),
  (c) => { throw new Error('Not implemented') },
)
