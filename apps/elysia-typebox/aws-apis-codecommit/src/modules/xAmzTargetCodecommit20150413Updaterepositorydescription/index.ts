import { Elysia, t } from 'elysia'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidRepositoryDescriptionExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDescriptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  RepositoryNameSchema,
  RepositoryNameRequiredExceptionSchema,
  UpdateRepositoryDescriptionInputSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413UpdaterepositorydescriptionModel } from './model'

export const xAmzTargetCodecommit20150413Updaterepositorydescription = new Elysia()
  .model({
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    InvalidRepositoryDescriptionException: InvalidRepositoryDescriptionExceptionSchema,
    InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
    RepositoryDescription: RepositoryDescriptionSchema,
    RepositoryDoesNotExistException: RepositoryDoesNotExistExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNameRequiredException: RepositoryNameRequiredExceptionSchema,
    UpdateRepositoryDescriptionInput: UpdateRepositoryDescriptionInputSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413UpdaterepositorydescriptionModel.UpdateRepositoryDescriptionHeaders,
      body: 'UpdateRepositoryDescriptionInput',
      response: {
        200: t.Void(),
        480: 'RepositoryNameRequiredException',
        481: 'RepositoryDoesNotExistException',
        482: 'InvalidRepositoryNameException',
        483: 'InvalidRepositoryDescriptionException',
        484: 'EncryptionIntegrityChecksFailedException',
        485: 'EncryptionKeyAccessDeniedException',
        486: 'EncryptionKeyDisabledException',
        487: 'EncryptionKeyNotFoundException',
        488: 'EncryptionKeyUnavailableException',
      },
      detail: {
        tags: [],
        description:
          '<p>Sets or changes the comment or description for a repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
        operationId: 'UpdateRepositoryDescription',
      },
    },
  )
