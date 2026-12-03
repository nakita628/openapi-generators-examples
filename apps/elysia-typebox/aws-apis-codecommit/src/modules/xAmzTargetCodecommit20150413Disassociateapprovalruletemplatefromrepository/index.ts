import { Elysia, t } from 'elysia'
import {
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  ApprovalRuleTemplateNameSchema,
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  DisassociateApprovalRuleTemplateFromRepositoryInputSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  RepositoryNameSchema,
  RepositoryNameRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413DisassociateapprovalruletemplatefromrepositoryModel } from './model'

export const xAmzTargetCodecommit20150413Disassociateapprovalruletemplatefromrepository =
  new Elysia()
    .model({
      ApprovalRuleTemplateDoesNotExistException: ApprovalRuleTemplateDoesNotExistExceptionSchema,
      ApprovalRuleTemplateName: ApprovalRuleTemplateNameSchema,
      ApprovalRuleTemplateNameRequiredException: ApprovalRuleTemplateNameRequiredExceptionSchema,
      DisassociateApprovalRuleTemplateFromRepositoryInput:
        DisassociateApprovalRuleTemplateFromRepositoryInputSchema,
      EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
      EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
      EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
      EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
      EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
      InvalidApprovalRuleTemplateNameException: InvalidApprovalRuleTemplateNameExceptionSchema,
      InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
      RepositoryDoesNotExistException: RepositoryDoesNotExistExceptionSchema,
      RepositoryName: RepositoryNameSchema,
      RepositoryNameRequiredException: RepositoryNameRequiredExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetCodecommit20150413DisassociateapprovalruletemplatefromrepositoryModel.DisassociateApprovalRuleTemplateFromRepositoryHeaders,
        body: 'DisassociateApprovalRuleTemplateFromRepositoryInput',
        response: {
          200: t.Void(),
          480: 'ApprovalRuleTemplateNameRequiredException',
          481: 'InvalidApprovalRuleTemplateNameException',
          482: 'ApprovalRuleTemplateDoesNotExistException',
          483: 'RepositoryNameRequiredException',
          484: 'InvalidRepositoryNameException',
          485: 'RepositoryDoesNotExistException',
          486: 'EncryptionIntegrityChecksFailedException',
          487: 'EncryptionKeyAccessDeniedException',
          488: 'EncryptionKeyDisabledException',
          489: 'EncryptionKeyNotFoundException',
          490: 'EncryptionKeyUnavailableException',
        },
        detail: {
          tags: [],
          description:
            'Removes the association between a template and a repository so that approval rules based on the template are not automatically created when pull requests are created in the specified repository. This does not delete any approval rules previously created for pull requests through the template association.',
          operationId: 'DisassociateApprovalRuleTemplateFromRepository',
        },
      },
    )
