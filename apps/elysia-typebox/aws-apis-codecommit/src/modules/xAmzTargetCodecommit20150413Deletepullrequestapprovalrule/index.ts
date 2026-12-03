import { Elysia } from 'elysia'
import {
  ApprovalRuleIdSchema,
  ApprovalRuleNameSchema,
  ApprovalRuleNameRequiredExceptionSchema,
  CannotDeleteApprovalRuleFromTemplateExceptionSchema,
  DeletePullRequestApprovalRuleInputSchema,
  DeletePullRequestApprovalRuleOutputSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidApprovalRuleNameExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  PullRequestIdSchema,
  PullRequestIdRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413DeletepullrequestapprovalruleModel } from './model'

export const xAmzTargetCodecommit20150413Deletepullrequestapprovalrule = new Elysia()
  .model({
    ApprovalRuleId: ApprovalRuleIdSchema,
    ApprovalRuleName: ApprovalRuleNameSchema,
    ApprovalRuleNameRequiredException: ApprovalRuleNameRequiredExceptionSchema,
    CannotDeleteApprovalRuleFromTemplateException:
      CannotDeleteApprovalRuleFromTemplateExceptionSchema,
    DeletePullRequestApprovalRuleInput: DeletePullRequestApprovalRuleInputSchema,
    DeletePullRequestApprovalRuleOutput: DeletePullRequestApprovalRuleOutputSchema,
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    InvalidApprovalRuleNameException: InvalidApprovalRuleNameExceptionSchema,
    InvalidPullRequestIdException: InvalidPullRequestIdExceptionSchema,
    PullRequestAlreadyClosedException: PullRequestAlreadyClosedExceptionSchema,
    PullRequestDoesNotExistException: PullRequestDoesNotExistExceptionSchema,
    PullRequestId: PullRequestIdSchema,
    PullRequestIdRequiredException: PullRequestIdRequiredExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413DeletepullrequestapprovalruleModel.DeletePullRequestApprovalRuleHeaders,
      body: 'DeletePullRequestApprovalRuleInput',
      response: {
        200: 'DeletePullRequestApprovalRuleOutput',
        480: 'PullRequestDoesNotExistException',
        481: 'InvalidPullRequestIdException',
        482: 'PullRequestIdRequiredException',
        483: 'PullRequestAlreadyClosedException',
        484: 'ApprovalRuleNameRequiredException',
        485: 'InvalidApprovalRuleNameException',
        486: 'CannotDeleteApprovalRuleFromTemplateException',
        487: 'EncryptionIntegrityChecksFailedException',
        488: 'EncryptionKeyAccessDeniedException',
        489: 'EncryptionKeyDisabledException',
        490: 'EncryptionKeyNotFoundException',
        491: 'EncryptionKeyUnavailableException',
      },
      detail: {
        tags: [],
        description:
          'Deletes an approval rule from a specified pull request. Approval rules can be deleted from a pull request only if the pull request is open, and if the approval rule was created specifically for a pull request and not generated from an approval rule template associated with the repository where the pull request was created. You cannot delete an approval rule from a merged or closed pull request.',
        operationId: 'DeletePullRequestApprovalRule',
      },
    },
  )
