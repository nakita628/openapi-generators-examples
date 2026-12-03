import { Elysia, t } from 'elysia'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidOverrideStatusExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  InvalidRevisionIdExceptionSchema,
  OverrideAlreadySetExceptionSchema,
  OverridePullRequestApprovalRulesInputSchema,
  OverrideStatusSchema,
  OverrideStatusRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  PullRequestIdSchema,
  PullRequestIdRequiredExceptionSchema,
  RevisionIdSchema,
  RevisionIdRequiredExceptionSchema,
  RevisionNotCurrentExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413OverridepullrequestapprovalrulesModel } from './model'

export const xAmzTargetCodecommit20150413Overridepullrequestapprovalrules = new Elysia()
  .model({
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    InvalidOverrideStatusException: InvalidOverrideStatusExceptionSchema,
    InvalidPullRequestIdException: InvalidPullRequestIdExceptionSchema,
    InvalidRevisionIdException: InvalidRevisionIdExceptionSchema,
    OverrideAlreadySetException: OverrideAlreadySetExceptionSchema,
    OverridePullRequestApprovalRulesInput: OverridePullRequestApprovalRulesInputSchema,
    OverrideStatus: OverrideStatusSchema,
    OverrideStatusRequiredException: OverrideStatusRequiredExceptionSchema,
    PullRequestAlreadyClosedException: PullRequestAlreadyClosedExceptionSchema,
    PullRequestDoesNotExistException: PullRequestDoesNotExistExceptionSchema,
    PullRequestId: PullRequestIdSchema,
    PullRequestIdRequiredException: PullRequestIdRequiredExceptionSchema,
    RevisionId: RevisionIdSchema,
    RevisionIdRequiredException: RevisionIdRequiredExceptionSchema,
    RevisionNotCurrentException: RevisionNotCurrentExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413OverridepullrequestapprovalrulesModel.OverridePullRequestApprovalRulesHeaders,
      body: 'OverridePullRequestApprovalRulesInput',
      response: {
        200: t.Void(),
        480: 'PullRequestDoesNotExistException',
        481: 'InvalidPullRequestIdException',
        482: 'PullRequestIdRequiredException',
        483: 'InvalidRevisionIdException',
        484: 'RevisionIdRequiredException',
        485: 'InvalidOverrideStatusException',
        486: 'OverrideStatusRequiredException',
        487: 'OverrideAlreadySetException',
        488: 'RevisionNotCurrentException',
        489: 'PullRequestAlreadyClosedException',
        490: 'EncryptionIntegrityChecksFailedException',
        491: 'EncryptionKeyAccessDeniedException',
        492: 'EncryptionKeyDisabledException',
        493: 'EncryptionKeyNotFoundException',
        494: 'EncryptionKeyUnavailableException',
      },
      detail: {
        tags: [],
        description:
          'Sets aside (overrides) all approval rule requirements for a specified pull request.',
        operationId: 'OverridePullRequestApprovalRules',
      },
    },
  )
