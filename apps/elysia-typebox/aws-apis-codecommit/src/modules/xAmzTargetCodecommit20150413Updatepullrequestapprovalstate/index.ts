import { Elysia, t } from 'elysia'
import {
  ApprovalStateSchema,
  ApprovalStateRequiredExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidApprovalStateExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  InvalidRevisionIdExceptionSchema,
  MaximumNumberOfApprovalsExceededExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  PullRequestCannotBeApprovedByAuthorExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  PullRequestIdSchema,
  PullRequestIdRequiredExceptionSchema,
  RevisionIdSchema,
  RevisionIdRequiredExceptionSchema,
  RevisionNotCurrentExceptionSchema,
  UpdatePullRequestApprovalStateInputSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413UpdatepullrequestapprovalstateModel } from './model'

export const xAmzTargetCodecommit20150413Updatepullrequestapprovalstate = new Elysia()
  .model({
    ApprovalState: ApprovalStateSchema,
    ApprovalStateRequiredException: ApprovalStateRequiredExceptionSchema,
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    InvalidApprovalStateException: InvalidApprovalStateExceptionSchema,
    InvalidPullRequestIdException: InvalidPullRequestIdExceptionSchema,
    InvalidRevisionIdException: InvalidRevisionIdExceptionSchema,
    MaximumNumberOfApprovalsExceededException: MaximumNumberOfApprovalsExceededExceptionSchema,
    PullRequestAlreadyClosedException: PullRequestAlreadyClosedExceptionSchema,
    PullRequestCannotBeApprovedByAuthorException:
      PullRequestCannotBeApprovedByAuthorExceptionSchema,
    PullRequestDoesNotExistException: PullRequestDoesNotExistExceptionSchema,
    PullRequestId: PullRequestIdSchema,
    PullRequestIdRequiredException: PullRequestIdRequiredExceptionSchema,
    RevisionId: RevisionIdSchema,
    RevisionIdRequiredException: RevisionIdRequiredExceptionSchema,
    RevisionNotCurrentException: RevisionNotCurrentExceptionSchema,
    UpdatePullRequestApprovalStateInput: UpdatePullRequestApprovalStateInputSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413UpdatepullrequestapprovalstateModel.UpdatePullRequestApprovalStateHeaders,
      body: 'UpdatePullRequestApprovalStateInput',
      response: {
        200: t.Void(),
        480: 'PullRequestDoesNotExistException',
        481: 'InvalidPullRequestIdException',
        482: 'PullRequestIdRequiredException',
        483: 'InvalidRevisionIdException',
        484: 'RevisionIdRequiredException',
        485: 'InvalidApprovalStateException',
        486: 'ApprovalStateRequiredException',
        487: 'PullRequestCannotBeApprovedByAuthorException',
        488: 'RevisionNotCurrentException',
        489: 'PullRequestAlreadyClosedException',
        490: 'MaximumNumberOfApprovalsExceededException',
        491: 'EncryptionIntegrityChecksFailedException',
        492: 'EncryptionKeyAccessDeniedException',
        493: 'EncryptionKeyDisabledException',
        494: 'EncryptionKeyNotFoundException',
        495: 'EncryptionKeyUnavailableException',
      },
      detail: {
        tags: [],
        description:
          "Updates the state of a user's approval on a pull request. The user is derived from the signed-in account when the request is made.",
        operationId: 'UpdatePullRequestApprovalState',
      },
    },
  )
