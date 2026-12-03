import { Elysia } from 'elysia'
import {
  DeleteRepositoryInputSchema,
  DeleteRepositoryOutputSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryIdSchema,
  RepositoryNameSchema,
  RepositoryNameRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413DeleterepositoryModel } from './model'

export const xAmzTargetCodecommit20150413Deleterepository = new Elysia()
  .model({
    DeleteRepositoryInput: DeleteRepositoryInputSchema,
    DeleteRepositoryOutput: DeleteRepositoryOutputSchema,
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
    RepositoryId: RepositoryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNameRequiredException: RepositoryNameRequiredExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.DeleteRepository', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodecommit20150413DeleterepositoryModel.DeleteRepositoryHeaders,
    body: 'DeleteRepositoryInput',
    response: {
      200: 'DeleteRepositoryOutput',
      480: 'RepositoryNameRequiredException',
      481: 'InvalidRepositoryNameException',
      482: 'EncryptionIntegrityChecksFailedException',
      483: 'EncryptionKeyAccessDeniedException',
      484: 'EncryptionKeyDisabledException',
      485: 'EncryptionKeyNotFoundException',
      486: 'EncryptionKeyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a repository. If a specified repository was already deleted, a null repository ID is returned.</p> <important> <p>Deleting a repository also deletes all associated objects and metadata. After a repository is deleted, all future push calls to the deleted repository fail.</p> </important>',
      operationId: 'DeleteRepository',
    },
  })
