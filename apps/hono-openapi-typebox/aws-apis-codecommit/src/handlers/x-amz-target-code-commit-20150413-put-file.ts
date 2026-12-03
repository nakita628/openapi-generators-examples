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
  BranchNameRequiredExceptionSchema,
  InvalidBranchNameExceptionSchema,
  ParentCommitIdRequiredExceptionSchema,
  InvalidParentCommitIdExceptionSchema,
  ParentCommitDoesNotExistExceptionSchema,
  ParentCommitIdOutdatedExceptionSchema,
  BranchDoesNotExistExceptionSchema,
  BranchNameIsTagNameExceptionSchema,
  PathRequiredExceptionSchema,
  InvalidPathExceptionSchema,
  FileContentSizeLimitExceededExceptionSchema,
  FolderContentSizeLimitExceededExceptionSchema,
  InvalidDeletionParameterExceptionSchema,
  InvalidFileModeExceptionSchema,
  NameLengthExceededExceptionSchema,
  InvalidEmailExceptionSchema,
  CommitMessageLengthExceededExceptionSchema,
  FileNameConflictsWithDirectoryNameExceptionSchema,
  DirectoryNameConflictsWithFileNameExceptionSchema,
  FilePathConflictsWithSubmodulePathExceptionSchema,
  PutFileOutputSchema,
  PutFileInputSchema,
  FileContentRequiredExceptionSchema,
  SameFileContentExceptionSchema,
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

export const xAmzTargetCodeCommit20150413PutFileHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PutFile',
  describeRoute({
    operationId: 'PutFile',
    description:
      'Adds or updates a file in a branch in an AWS CodeCommit repository, and generates a commit for the addition in the specified branch.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PutFileOutputSchema)) },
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
        description: 'ParentCommitIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ParentCommitIdRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidParentCommitIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParentCommitIdExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ParentCommitDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ParentCommitDoesNotExistExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ParentCommitIdOutdatedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ParentCommitIdOutdatedExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'FileContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileContentRequiredExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'FileContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileContentSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'FolderContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FolderContentSizeLimitExceededExceptionSchema)),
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
        description: 'InvalidPathException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidPathExceptionSchema)) },
        },
      },
      '492': {
        description: 'BranchNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BranchNameRequiredExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidBranchNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidBranchNameExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'BranchDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BranchDoesNotExistExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'BranchNameIsTagNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BranchNameIsTagNameExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'InvalidFileModeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidFileModeExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'NameLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NameLengthExceededExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'InvalidEmailException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidEmailExceptionSchema)) },
        },
      },
      '499': {
        description: 'CommitMessageLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitMessageLengthExceededExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'InvalidDeletionParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeletionParameterExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '503': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
      '506': {
        description: 'SameFileContentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SameFileContentExceptionSchema)),
          },
        },
      },
      '507': {
        description: 'FileNameConflictsWithDirectoryNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileNameConflictsWithDirectoryNameExceptionSchema)),
          },
        },
      },
      '508': {
        description: 'DirectoryNameConflictsWithFileNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectoryNameConflictsWithFileNameExceptionSchema)),
          },
        },
      },
      '509': {
        description: 'FilePathConflictsWithSubmodulePathException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FilePathConflictsWithSubmodulePathExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.PutFile'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutFileInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
