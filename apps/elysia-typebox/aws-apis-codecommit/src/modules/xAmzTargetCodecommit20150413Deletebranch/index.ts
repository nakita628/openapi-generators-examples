import { Elysia } from 'elysia'
import {
  BranchInfoSchema,
  BranchNameSchema,
  BranchNameRequiredExceptionSchema,
  CommitIdSchema,
  DefaultBranchCannotBeDeletedExceptionSchema,
  DeleteBranchInputSchema,
  DeleteBranchOutputSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidBranchNameExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  RepositoryNameSchema,
  RepositoryNameRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413DeletebranchModel } from './model'

export const xAmzTargetCodecommit20150413Deletebranch = new Elysia()
  .model({
    BranchInfo: BranchInfoSchema,
    BranchName: BranchNameSchema,
    BranchNameRequiredException: BranchNameRequiredExceptionSchema,
    CommitId: CommitIdSchema,
    DefaultBranchCannotBeDeletedException: DefaultBranchCannotBeDeletedExceptionSchema,
    DeleteBranchInput: DeleteBranchInputSchema,
    DeleteBranchOutput: DeleteBranchOutputSchema,
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    InvalidBranchNameException: InvalidBranchNameExceptionSchema,
    InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
    RepositoryDoesNotExistException: RepositoryDoesNotExistExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNameRequiredException: RepositoryNameRequiredExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.DeleteBranch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodecommit20150413DeletebranchModel.DeleteBranchHeaders,
    body: 'DeleteBranchInput',
    response: {
      200: 'DeleteBranchOutput',
      480: 'RepositoryNameRequiredException',
      481: 'RepositoryDoesNotExistException',
      482: 'InvalidRepositoryNameException',
      483: 'BranchNameRequiredException',
      484: 'InvalidBranchNameException',
      485: 'DefaultBranchCannotBeDeletedException',
      486: 'EncryptionIntegrityChecksFailedException',
      487: 'EncryptionKeyAccessDeniedException',
      488: 'EncryptionKeyDisabledException',
      489: 'EncryptionKeyNotFoundException',
      490: 'EncryptionKeyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a branch from a repository, unless that branch is the default branch for the repository. ',
      operationId: 'DeleteBranch',
    },
  })
