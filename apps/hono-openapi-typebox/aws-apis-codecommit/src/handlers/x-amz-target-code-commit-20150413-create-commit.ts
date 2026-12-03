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
  CreateCommitOutputSchema,
  CreateCommitInputSchema,
  ParentCommitIdRequiredExceptionSchema,
  InvalidParentCommitIdExceptionSchema,
  ParentCommitDoesNotExistExceptionSchema,
  ParentCommitIdOutdatedExceptionSchema,
  BranchDoesNotExistExceptionSchema,
  BranchNameIsTagNameExceptionSchema,
  FileEntryRequiredExceptionSchema,
  MaximumFileEntriesExceededExceptionSchema,
  PutFileEntryConflictExceptionSchema,
  SourceFileOrContentRequiredExceptionSchema,
  FileContentAndSourceFileSpecifiedExceptionSchema,
  PathRequiredExceptionSchema,
  InvalidPathExceptionSchema,
  SamePathRequestExceptionSchema,
  FileDoesNotExistExceptionSchema,
  FileContentSizeLimitExceededExceptionSchema,
  FolderContentSizeLimitExceededExceptionSchema,
  InvalidDeletionParameterExceptionSchema,
  RestrictedSourceFileExceptionSchema,
  FileModeRequiredExceptionSchema,
  InvalidFileModeExceptionSchema,
  NameLengthExceededExceptionSchema,
  InvalidEmailExceptionSchema,
  CommitMessageLengthExceededExceptionSchema,
  NoChangeExceptionSchema,
  FileNameConflictsWithDirectoryNameExceptionSchema,
  DirectoryNameConflictsWithFileNameExceptionSchema,
  FilePathConflictsWithSubmodulePathExceptionSchema,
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

export const xAmzTargetCodeCommit20150413CreateCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateCommit',
  describeRoute({
    operationId: 'CreateCommit',
    description: 'Creates a commit for a repository on the tip of a specified branch.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CreateCommitOutputSchema)) },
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
        description: 'BranchNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BranchNameRequiredExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidBranchNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidBranchNameExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'BranchDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BranchDoesNotExistExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'BranchNameIsTagNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BranchNameIsTagNameExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'FileEntryRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileEntryRequiredExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'MaximumFileEntriesExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaximumFileEntriesExceededExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'PutFileEntryConflictException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PutFileEntryConflictExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'SourceFileOrContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SourceFileOrContentRequiredExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'FileContentAndSourceFileSpecifiedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileContentAndSourceFileSpecifiedExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'PathRequiredException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PathRequiredExceptionSchema)) },
        },
      },
      '497': {
        description: 'InvalidPathException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidPathExceptionSchema)) },
        },
      },
      '498': {
        description: 'SamePathRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SamePathRequestExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'FileDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileDoesNotExistExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'FileContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileContentSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'FolderContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FolderContentSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'InvalidDeletionParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeletionParameterExceptionSchema)),
          },
        },
      },
      '503': {
        description: 'RestrictedSourceFileException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RestrictedSourceFileExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'FileModeRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileModeRequiredExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'InvalidFileModeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidFileModeExceptionSchema)),
          },
        },
      },
      '506': {
        description: 'NameLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NameLengthExceededExceptionSchema)),
          },
        },
      },
      '507': {
        description: 'InvalidEmailException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidEmailExceptionSchema)) },
        },
      },
      '508': {
        description: 'CommitMessageLengthExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitMessageLengthExceededExceptionSchema)),
          },
        },
      },
      '509': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
          },
        },
      },
      '510': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '511': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '512': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '513': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
      '514': {
        description: 'NoChangeException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NoChangeExceptionSchema)) },
        },
      },
      '515': {
        description: 'FileNameConflictsWithDirectoryNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FileNameConflictsWithDirectoryNameExceptionSchema)),
          },
        },
      },
      '516': {
        description: 'DirectoryNameConflictsWithFileNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectoryNameConflictsWithFileNameExceptionSchema)),
          },
        },
      },
      '517': {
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.CreateCommit'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateCommitInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
