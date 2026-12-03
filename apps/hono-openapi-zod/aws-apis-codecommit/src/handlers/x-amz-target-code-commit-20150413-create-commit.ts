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

export const xAmzTargetCodeCommit20150413CreateCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateCommit',
  describeRoute({
    operationId: 'CreateCommit',
    description: 'Creates a commit for a repository on the tip of a specified branch.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateCommitOutputSchema) } },
      },
      '480': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '482': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'ParentCommitIdRequiredException',
        content: {
          'application/json': { schema: resolver(ParentCommitIdRequiredExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidParentCommitIdException',
        content: { 'application/json': { schema: resolver(InvalidParentCommitIdExceptionSchema) } },
      },
      '485': {
        description: 'ParentCommitDoesNotExistException',
        content: {
          'application/json': { schema: resolver(ParentCommitDoesNotExistExceptionSchema) },
        },
      },
      '486': {
        description: 'ParentCommitIdOutdatedException',
        content: {
          'application/json': { schema: resolver(ParentCommitIdOutdatedExceptionSchema) },
        },
      },
      '487': {
        description: 'BranchNameRequiredException',
        content: { 'application/json': { schema: resolver(BranchNameRequiredExceptionSchema) } },
      },
      '488': {
        description: 'InvalidBranchNameException',
        content: { 'application/json': { schema: resolver(InvalidBranchNameExceptionSchema) } },
      },
      '489': {
        description: 'BranchDoesNotExistException',
        content: { 'application/json': { schema: resolver(BranchDoesNotExistExceptionSchema) } },
      },
      '490': {
        description: 'BranchNameIsTagNameException',
        content: { 'application/json': { schema: resolver(BranchNameIsTagNameExceptionSchema) } },
      },
      '491': {
        description: 'FileEntryRequiredException',
        content: { 'application/json': { schema: resolver(FileEntryRequiredExceptionSchema) } },
      },
      '492': {
        description: 'MaximumFileEntriesExceededException',
        content: {
          'application/json': { schema: resolver(MaximumFileEntriesExceededExceptionSchema) },
        },
      },
      '493': {
        description: 'PutFileEntryConflictException',
        content: { 'application/json': { schema: resolver(PutFileEntryConflictExceptionSchema) } },
      },
      '494': {
        description: 'SourceFileOrContentRequiredException',
        content: {
          'application/json': { schema: resolver(SourceFileOrContentRequiredExceptionSchema) },
        },
      },
      '495': {
        description: 'FileContentAndSourceFileSpecifiedException',
        content: {
          'application/json': {
            schema: resolver(FileContentAndSourceFileSpecifiedExceptionSchema),
          },
        },
      },
      '496': {
        description: 'PathRequiredException',
        content: { 'application/json': { schema: resolver(PathRequiredExceptionSchema) } },
      },
      '497': {
        description: 'InvalidPathException',
        content: { 'application/json': { schema: resolver(InvalidPathExceptionSchema) } },
      },
      '498': {
        description: 'SamePathRequestException',
        content: { 'application/json': { schema: resolver(SamePathRequestExceptionSchema) } },
      },
      '499': {
        description: 'FileDoesNotExistException',
        content: { 'application/json': { schema: resolver(FileDoesNotExistExceptionSchema) } },
      },
      '500': {
        description: 'FileContentSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(FileContentSizeLimitExceededExceptionSchema) },
        },
      },
      '501': {
        description: 'FolderContentSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(FolderContentSizeLimitExceededExceptionSchema) },
        },
      },
      '502': {
        description: 'InvalidDeletionParameterException',
        content: {
          'application/json': { schema: resolver(InvalidDeletionParameterExceptionSchema) },
        },
      },
      '503': {
        description: 'RestrictedSourceFileException',
        content: { 'application/json': { schema: resolver(RestrictedSourceFileExceptionSchema) } },
      },
      '504': {
        description: 'FileModeRequiredException',
        content: { 'application/json': { schema: resolver(FileModeRequiredExceptionSchema) } },
      },
      '505': {
        description: 'InvalidFileModeException',
        content: { 'application/json': { schema: resolver(InvalidFileModeExceptionSchema) } },
      },
      '506': {
        description: 'NameLengthExceededException',
        content: { 'application/json': { schema: resolver(NameLengthExceededExceptionSchema) } },
      },
      '507': {
        description: 'InvalidEmailException',
        content: { 'application/json': { schema: resolver(InvalidEmailExceptionSchema) } },
      },
      '508': {
        description: 'CommitMessageLengthExceededException',
        content: {
          'application/json': { schema: resolver(CommitMessageLengthExceededExceptionSchema) },
        },
      },
      '509': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '510': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '511': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '512': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '513': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
      '514': {
        description: 'NoChangeException',
        content: { 'application/json': { schema: resolver(NoChangeExceptionSchema) } },
      },
      '515': {
        description: 'FileNameConflictsWithDirectoryNameException',
        content: {
          'application/json': {
            schema: resolver(FileNameConflictsWithDirectoryNameExceptionSchema),
          },
        },
      },
      '516': {
        description: 'DirectoryNameConflictsWithFileNameException',
        content: {
          'application/json': {
            schema: resolver(DirectoryNameConflictsWithFileNameExceptionSchema),
          },
        },
      },
      '517': {
        description: 'FilePathConflictsWithSubmodulePathException',
        content: {
          'application/json': {
            schema: resolver(FilePathConflictsWithSubmodulePathExceptionSchema),
          },
        },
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
      'x-amz-target': z.literal('CodeCommit_20150413.CreateCommit'),
    }),
  ),
  validator('json', CreateCommitInputSchema),
  (c) => { throw new Error('Not implemented') },
)
