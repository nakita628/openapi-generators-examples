import { Elysia, t } from 'elysia'
import {
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  AssociateApprovalRuleTemplateWithRepositoryInputSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  RepositoryNameSchema,
  RepositoryNameRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413AssociateapprovalruletemplatewithrepositoryModel } from './model'

export const xAmzTargetCodecommit20150413Associateapprovalruletemplatewithrepository = new Elysia()
  .model({
    ApprovalRuleTemplateDoesNotExistException: ApprovalRuleTemplateDoesNotExistExceptionSchema,
    ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
    ApprovalRuleTemplateNameRequiredException: ApprovalRuleTemplateNameRequiredExceptionSchema,
    AssociateApprovalRuleTemplateWithRepositoryInput:
      AssociateApprovalRuleTemplateWithRepositoryInputSchema,
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    InvalidApprovalRuleTemplateNameException: InvalidApprovalRuleTemplateNameExceptionSchema,
    InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
    MaximumRuleTemplatesAssociatedWithRepositoryException:
      MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema,
    RepositoryDoesNotExistException: RepositoryDoesNotExistExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNameRequiredException: RepositoryNameRequiredExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413AssociateapprovalruletemplatewithrepositoryModel.AssociateApprovalRuleTemplateWithRepositoryHeaders,
      body: 'AssociateApprovalRuleTemplateWithRepositoryInput',
      response: {
        200: t.Void(),
        480: 'ApprovalRuleTemplateNameRequiredException',
        481: 'InvalidApprovalRuleTemplateNameException',
        482: 'ApprovalRuleTemplateDoesNotExistException',
        483: 'MaximumRuleTemplatesAssociatedWithRepositoryException',
        484: 'RepositoryNameRequiredException',
        485: 'InvalidRepositoryNameException',
        486: 'RepositoryDoesNotExistException',
        487: 'EncryptionIntegrityChecksFailedException',
        488: 'EncryptionKeyAccessDeniedException',
        489: 'EncryptionKeyDisabledException',
        490: 'EncryptionKeyNotFoundException',
        491: 'EncryptionKeyUnavailableException',
      },
      detail: {
        tags: [],
        description:
          'Creates an association between an approval rule template and a specified repository. Then, the next time a pull request is created in the repository where the destination reference (if specified) matches the destination reference (branch) for the pull request, an approval rule that matches the template conditions is automatically created for that pull request. If no destination references are specified in the template, an approval rule that matches the template contents is created for all pull requests in that repository.',
        operationId: 'AssociateApprovalRuleTemplateWithRepository',
      },
    },
  )
