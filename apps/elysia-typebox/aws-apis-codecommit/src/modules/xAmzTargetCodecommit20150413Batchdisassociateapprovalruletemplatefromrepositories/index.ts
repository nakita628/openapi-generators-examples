import { Elysia } from 'elysia'
import {
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  MaximumRepositoryNamesExceededExceptionSchema,
  RepositoryNameSchema,
  RepositoryNameListSchema,
  RepositoryNamesRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413BatchdisassociateapprovalruletemplatefromrepositoriesModel } from './model'

export const xAmzTargetCodecommit20150413Batchdisassociateapprovalruletemplatefromrepositories =
  new Elysia()
    .model({
      ApprovalRuleTemplateDoesNotExistException: ApprovalRuleTemplateDoesNotExistExceptionSchema,
      ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
      ApprovalRuleTemplateNameRequiredException: ApprovalRuleTemplateNameRequiredExceptionSchema,
      BatchDisassociateApprovalRuleTemplateFromRepositoriesError:
        BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema,
      BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsList:
        BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema,
      BatchDisassociateApprovalRuleTemplateFromRepositoriesInput:
        BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema,
      BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput:
        BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema,
      EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
      EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
      EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
      EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
      EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
      ErrorCode: ErrorCodeSchema,
      ErrorMessage: ErrorMessageSchema,
      InvalidApprovalRuleTemplateNameException: InvalidApprovalRuleTemplateNameExceptionSchema,
      MaximumRepositoryNamesExceededException: MaximumRepositoryNamesExceededExceptionSchema,
      RepositoryName: RepositoryNameSchema,
      RepositoryNameList: RepositoryNameListSchema,
      RepositoryNamesRequiredException: RepositoryNamesRequiredExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetCodecommit20150413BatchdisassociateapprovalruletemplatefromrepositoriesModel.BatchDisassociateApprovalRuleTemplateFromRepositoriesHeaders,
        body: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesInput',
        response: {
          200: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput',
          480: 'ApprovalRuleTemplateNameRequiredException',
          481: 'InvalidApprovalRuleTemplateNameException',
          482: 'ApprovalRuleTemplateDoesNotExistException',
          483: 'RepositoryNamesRequiredException',
          484: 'MaximumRepositoryNamesExceededException',
          485: 'EncryptionIntegrityChecksFailedException',
          486: 'EncryptionKeyAccessDeniedException',
          487: 'EncryptionKeyDisabledException',
          488: 'EncryptionKeyNotFoundException',
          489: 'EncryptionKeyUnavailableException',
        },
        detail: {
          tags: [],
          description:
            'Removes the association between an approval rule template and one or more specified repositories. ',
          operationId: 'BatchDisassociateApprovalRuleTemplateFromRepositories',
        },
      },
    )
