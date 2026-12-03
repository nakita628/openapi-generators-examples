import { Elysia } from 'elysia'
import {
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema,
  BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema,
  BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema,
  BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema,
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
import { XAmzTargetCodecommit20150413BatchassociateapprovalruletemplatewithrepositoriesModel } from './model'

export const xAmzTargetCodecommit20150413Batchassociateapprovalruletemplatewithrepositories =
  new Elysia()
    .model({
      ApprovalRuleTemplateDoesNotExistException: ApprovalRuleTemplateDoesNotExistExceptionSchema,
      ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
      ApprovalRuleTemplateNameRequiredException: ApprovalRuleTemplateNameRequiredExceptionSchema,
      BatchAssociateApprovalRuleTemplateWithRepositoriesError:
        BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema,
      BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsList:
        BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema,
      BatchAssociateApprovalRuleTemplateWithRepositoriesInput:
        BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema,
      BatchAssociateApprovalRuleTemplateWithRepositoriesOutput:
        BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema,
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
      '/#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetCodecommit20150413BatchassociateapprovalruletemplatewithrepositoriesModel.BatchAssociateApprovalRuleTemplateWithRepositoriesHeaders,
        body: 'BatchAssociateApprovalRuleTemplateWithRepositoriesInput',
        response: {
          200: 'BatchAssociateApprovalRuleTemplateWithRepositoriesOutput',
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
            'Creates an association between an approval rule template and one or more specified repositories. ',
          operationId: 'BatchAssociateApprovalRuleTemplateWithRepositories',
        },
      },
    )
