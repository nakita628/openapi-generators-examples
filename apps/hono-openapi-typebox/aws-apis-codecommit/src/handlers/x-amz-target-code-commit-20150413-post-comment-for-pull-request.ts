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
            schema: resolver(toStandardSchemaV1(PostCommentForPullRequestOutputSchema)),
          },
        },
      },
      '480': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidPullRequestIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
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
        description: 'RepositoryNotAssociatedWithPullRequestException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(RepositoryNotAssociatedWithPullRequestExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ClientRequestTokenRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClientRequestTokenRequiredExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidClientRequestTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidClientRequestTokenExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'IdempotencyParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotencyParameterMismatchExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'CommentContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentContentRequiredExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'CommentContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentContentSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidFileLocationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidFileLocationExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidRelativeFileVersionEnumException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRelativeFileVersionEnumExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'PathRequiredException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PathRequiredExceptionSchema)) },
        },
      },
      '495': {
        description: 'InvalidFilePositionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidFilePositionExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'CommitIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitIdRequiredExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'InvalidCommitIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidCommitIdExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'BeforeCommitIdAndAfterCommitIdAreSameException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema),
            ),
          },
        },
      },
      '499': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '503': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'CommitDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitDoesNotExistExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'InvalidPathException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidPathExceptionSchema)) },
        },
      },
      '506': {
        description: 'PathDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PathDoesNotExistExceptionSchema)),
          },
        },
      },
      '507': {
        description: 'PathRequiredException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PathRequiredExceptionSchema)) },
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.PostCommentForPullRequest'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PostCommentForPullRequestInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
