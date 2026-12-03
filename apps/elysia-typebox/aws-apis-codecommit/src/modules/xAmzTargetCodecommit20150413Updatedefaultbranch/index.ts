import { Elysia, t } from 'elysia'
import {
  BranchDoesNotExistExceptionSchema,
  BranchNameSchema,
  BranchNameRequiredExceptionSchema,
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
  UpdateDefaultBranchInputSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413UpdatedefaultbranchModel } from './model'

export const xAmzTargetCodecommit20150413Updatedefaultbranch = new Elysia()
  .model({
    BranchDoesNotExistException: BranchDoesNotExistExceptionSchema,
    BranchName: BranchNameSchema,
    BranchNameRequiredException: BranchNameRequiredExceptionSchema,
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
    UpdateDefaultBranchInput: UpdateDefaultBranchInputSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodecommit20150413UpdatedefaultbranchModel.UpdateDefaultBranchHeaders,
    body: 'UpdateDefaultBranchInput',
    response: {
      200: t.Void(),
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
        '<p>Sets or changes the default branch name for the specified repository.</p> <note> <p>If you use this operation to change the default branch name to the current default branch name, a success message is returned even though the default branch did not change.</p> </note>',
      operationId: 'UpdateDefaultBranch',
    },
  })
