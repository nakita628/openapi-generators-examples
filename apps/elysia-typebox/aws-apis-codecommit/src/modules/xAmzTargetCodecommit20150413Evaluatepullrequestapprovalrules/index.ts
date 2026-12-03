import { Elysia } from 'elysia'
import {
  ApprovalRuleNameSchema,
  ApprovalRulesNotSatisfiedListSchema,
  ApprovalRulesSatisfiedListSchema,
  ApprovedSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  EvaluatePullRequestApprovalRulesInputSchema,
  EvaluatePullRequestApprovalRulesOutputSchema,
  EvaluationSchema,
  InvalidPullRequestIdExceptionSchema,
  InvalidRevisionIdExceptionSchema,
  OverriddenSchema,
  PullRequestDoesNotExistExceptionSchema,
  PullRequestIdSchema,
  PullRequestIdRequiredExceptionSchema,
  RevisionIdSchema,
  RevisionIdRequiredExceptionSchema,
  RevisionNotCurrentExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413EvaluatepullrequestapprovalrulesModel } from './model'

export const xAmzTargetCodecommit20150413Evaluatepullrequestapprovalrules = new Elysia()
  .model({
    ApprovalRuleName: ApprovalRuleNameSchema,
    ApprovalRulesNotSatisfiedList: ApprovalRulesNotSatisfiedListSchema,
    ApprovalRulesSatisfiedList: ApprovalRulesSatisfiedListSchema,
    Approved: ApprovedSchema,
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    EvaluatePullRequestApprovalRulesInput: EvaluatePullRequestApprovalRulesInputSchema,
    EvaluatePullRequestApprovalRulesOutput: EvaluatePullRequestApprovalRulesOutputSchema,
    Evaluation: EvaluationSchema,
    InvalidPullRequestIdException: InvalidPullRequestIdExceptionSchema,
    InvalidRevisionIdException: InvalidRevisionIdExceptionSchema,
    Overridden: OverriddenSchema,
    PullRequestDoesNotExistException: PullRequestDoesNotExistExceptionSchema,
    PullRequestId: PullRequestIdSchema,
    PullRequestIdRequiredException: PullRequestIdRequiredExceptionSchema,
    RevisionId: RevisionIdSchema,
    RevisionIdRequiredException: RevisionIdRequiredExceptionSchema,
    RevisionNotCurrentException: RevisionNotCurrentExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413EvaluatepullrequestapprovalrulesModel.EvaluatePullRequestApprovalRulesHeaders,
      body: 'EvaluatePullRequestApprovalRulesInput',
      response: {
        200: 'EvaluatePullRequestApprovalRulesOutput',
        480: 'PullRequestDoesNotExistException',
        481: 'InvalidPullRequestIdException',
        482: 'PullRequestIdRequiredException',
        483: 'InvalidRevisionIdException',
        484: 'RevisionIdRequiredException',
        485: 'RevisionNotCurrentException',
        486: 'EncryptionIntegrityChecksFailedException',
        487: 'EncryptionKeyAccessDeniedException',
        488: 'EncryptionKeyDisabledException',
        489: 'EncryptionKeyNotFoundException',
        490: 'EncryptionKeyUnavailableException',
      },
      detail: {
        tags: [],
        description:
          'Evaluates whether a pull request has met all the conditions specified in its associated approval rules.',
        operationId: 'EvaluatePullRequestApprovalRules',
      },
    },
  )
