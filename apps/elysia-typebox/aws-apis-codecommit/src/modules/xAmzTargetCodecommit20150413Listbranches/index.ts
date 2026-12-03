import { Elysia } from 'elysia'
import {
  BranchNameSchema,
  BranchNameListSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidContinuationTokenExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  ListBranchesInputSchema,
  ListBranchesOutputSchema,
  NextTokenSchema,
  RepositoryDoesNotExistExceptionSchema,
  RepositoryNameSchema,
  RepositoryNameRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413ListbranchesModel } from './model'

export const xAmzTargetCodecommit20150413Listbranches = new Elysia()
  .model({
    BranchName: BranchNameSchema,
    BranchNameList: BranchNameListSchema,
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    InvalidContinuationTokenException: InvalidContinuationTokenExceptionSchema,
    InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
    ListBranchesInput: ListBranchesInputSchema,
    ListBranchesOutput: ListBranchesOutputSchema,
    NextToken: NextTokenSchema,
    RepositoryDoesNotExistException: RepositoryDoesNotExistExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNameRequiredException: RepositoryNameRequiredExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.ListBranches', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetCodecommit20150413ListbranchesModel.ListBranchesQuery,
    headers: XAmzTargetCodecommit20150413ListbranchesModel.ListBranchesHeaders,
    body: 'ListBranchesInput',
    response: {
      200: 'ListBranchesOutput',
      480: 'RepositoryNameRequiredException',
      481: 'RepositoryDoesNotExistException',
      482: 'InvalidRepositoryNameException',
      483: 'EncryptionIntegrityChecksFailedException',
      484: 'EncryptionKeyAccessDeniedException',
      485: 'EncryptionKeyDisabledException',
      486: 'EncryptionKeyNotFoundException',
      487: 'EncryptionKeyUnavailableException',
      488: 'InvalidContinuationTokenException',
    },
    detail: {
      tags: [],
      description: 'Gets information about one or more branches in a repository.',
      operationId: 'ListBranches',
    },
  })
