import { Elysia } from 'elysia'
import {
  BranchDoesNotExistExceptionSchema,
  BranchInfoSchema,
  BranchNameSchema,
  BranchNameRequiredExceptionSchema,
  CommitIdSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  GetBranchInputSchema,
  GetBranchOutputSchema,
  InvalidBranchNameExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  RepositoryNameSchema,
  RepositoryNameRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413GetbranchModel } from './model'

export const xAmzTargetCodecommit20150413Getbranch = new Elysia()
  .model({
    BranchDoesNotExistException: BranchDoesNotExistExceptionSchema,
    BranchInfo: BranchInfoSchema,
    BranchName: BranchNameSchema,
    BranchNameRequiredException: BranchNameRequiredExceptionSchema,
    CommitId: CommitIdSchema,
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    GetBranchInput: GetBranchInputSchema,
    GetBranchOutput: GetBranchOutputSchema,
    InvalidBranchNameException: InvalidBranchNameExceptionSchema,
    InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
    RepositoryDoesNotExistException: RepositoryDoesNotExistExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNameRequiredException: RepositoryNameRequiredExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.GetBranch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodecommit20150413GetbranchModel.GetBranchHeaders,
    body: 'GetBranchInput',
    response: {
      200: 'GetBranchOutput',
      480: 'RepositoryNameRequiredException',
      481: 'RepositoryDoesNotExistException',
      482: 'InvalidRepositoryNameException',
      483: 'BranchNameRequiredException',
      484: 'InvalidBranchNameException',
      485: 'BranchDoesNotExistException',
      486: 'EncryptionIntegrityChecksFailedException',
      487: 'EncryptionKeyAccessDeniedException',
      488: 'EncryptionKeyDisabledException',
      489: 'EncryptionKeyNotFoundException',
      490: 'EncryptionKeyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about a repository branch, including its name and the last commit ID.',
      operationId: 'GetBranch',
    },
  })
