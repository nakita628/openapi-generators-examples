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

export const xAmzTargetCodeCommit20150413PostCommentForComparedCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit',
  describeRoute({
    operationId: 'PostCommentForComparedCommit',
    description: 'Posts a comment on the comparison between two commits.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PostCommentForComparedCommitOutputSchema)),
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
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ClientRequestTokenRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClientRequestTokenRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidClientRequestTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidClientRequestTokenExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'IdempotencyParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotencyParameterMismatchExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'CommentContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentContentRequiredExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'CommentContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentContentSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidFileLocationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidFileLocationExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidRelativeFileVersionEnumException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRelativeFileVersionEnumExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'PathRequiredException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PathRequiredExceptionSchema)) },
        },
      },
      '491': {
        description: 'InvalidFilePositionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidFilePositionExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'CommitIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitIdRequiredExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidCommitIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidCommitIdExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'BeforeCommitIdAndAfterCommitIdAreSameException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema),
            ),
          },
        },
      },
      '495': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'CommitDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitDoesNotExistExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'InvalidPathException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidPathExceptionSchema)) },
        },
      },
      '502': {
        description: 'PathDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PathDoesNotExistExceptionSchema)),
          },
        },
      },
      '503': {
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.PostCommentForComparedCommit'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PostCommentForComparedCommitInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
