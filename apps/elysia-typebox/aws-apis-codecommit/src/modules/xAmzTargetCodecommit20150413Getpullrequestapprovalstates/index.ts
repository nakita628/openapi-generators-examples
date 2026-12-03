import { Elysia } from 'elysia'
import {
  ApprovalSchema,
  ApprovalListSchema,
  ApprovalStateSchema,
  ArnSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  GetPullRequestApprovalStatesInputSchema,
  GetPullRequestApprovalStatesOutputSchema,
  InvalidPullRequestIdExceptionSchema,
  InvalidRevisionIdExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  PullRequestIdSchema,
  PullRequestIdRequiredExceptionSchema,
  RevisionIdSchema,
  RevisionIdRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413GetpullrequestapprovalstatesModel } from './model'

export const xAmzTargetCodecommit20150413Getpullrequestapprovalstates = new Elysia()
  .model({
    Approval: ApprovalSchema,
    ApprovalList: ApprovalListSchema,
    ApprovalState: ApprovalStateSchema,
    Arn: ArnSchema,
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    GetPullRequestApprovalStatesInput: GetPullRequestApprovalStatesInputSchema,
    GetPullRequestApprovalStatesOutput: GetPullRequestApprovalStatesOutputSchema,
    InvalidPullRequestIdException: InvalidPullRequestIdExceptionSchema,
    InvalidRevisionIdException: InvalidRevisionIdExceptionSchema,
    PullRequestDoesNotExistException: PullRequestDoesNotExistExceptionSchema,
    PullRequestId: PullRequestIdSchema,
    PullRequestIdRequiredException: PullRequestIdRequiredExceptionSchema,
    RevisionId: RevisionIdSchema,
    RevisionIdRequiredException: RevisionIdRequiredExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413GetpullrequestapprovalstatesModel.GetPullRequestApprovalStatesHeaders,
      body: 'GetPullRequestApprovalStatesInput',
      response: {
        200: 'GetPullRequestApprovalStatesOutput',
        480: 'PullRequestDoesNotExistException',
        481: 'InvalidPullRequestIdException',
        482: 'PullRequestIdRequiredException',
        483: 'InvalidRevisionIdException',
        484: 'RevisionIdRequiredException',
        485: 'EncryptionIntegrityChecksFailedException',
        486: 'EncryptionKeyAccessDeniedException',
        487: 'EncryptionKeyDisabledException',
        488: 'EncryptionKeyNotFoundException',
        489: 'EncryptionKeyUnavailableException',
      },
      detail: {
        tags: [],
        description:
          'Gets information about the approval states for a specified pull request. Approval states only apply to pull requests that have one or more approval rules applied to them.',
        operationId: 'GetPullRequestApprovalStates',
      },
    },
  )
