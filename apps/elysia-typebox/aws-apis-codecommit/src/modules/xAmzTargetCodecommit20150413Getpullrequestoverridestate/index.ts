import { Elysia } from 'elysia'
import {
  ArnSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  GetPullRequestOverrideStateInputSchema,
  GetPullRequestOverrideStateOutputSchema,
  InvalidPullRequestIdExceptionSchema,
  InvalidRevisionIdExceptionSchema,
  OverriddenSchema,
  PullRequestDoesNotExistExceptionSchema,
  PullRequestIdSchema,
  PullRequestIdRequiredExceptionSchema,
  RevisionIdSchema,
  RevisionIdRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413GetpullrequestoverridestateModel } from './model'

export const xAmzTargetCodecommit20150413Getpullrequestoverridestate = new Elysia()
  .model({
    Arn: ArnSchema,
    EncryptionIntegrityChecksFailedException: EncryptionIntegrityChecksFailedExceptionSchema,
    EncryptionKeyAccessDeniedException: EncryptionKeyAccessDeniedExceptionSchema,
    EncryptionKeyDisabledException: EncryptionKeyDisabledExceptionSchema,
    EncryptionKeyNotFoundException: EncryptionKeyNotFoundExceptionSchema,
    EncryptionKeyUnavailableException: EncryptionKeyUnavailableExceptionSchema,
    GetPullRequestOverrideStateInput: GetPullRequestOverrideStateInputSchema,
    GetPullRequestOverrideStateOutput: GetPullRequestOverrideStateOutputSchema,
    InvalidPullRequestIdException: InvalidPullRequestIdExceptionSchema,
    InvalidRevisionIdException: InvalidRevisionIdExceptionSchema,
    Overridden: OverriddenSchema,
    PullRequestDoesNotExistException: PullRequestDoesNotExistExceptionSchema,
    PullRequestId: PullRequestIdSchema,
    PullRequestIdRequiredException: PullRequestIdRequiredExceptionSchema,
    RevisionId: RevisionIdSchema,
    RevisionIdRequiredException: RevisionIdRequiredExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodecommit20150413GetpullrequestoverridestateModel.GetPullRequestOverrideStateHeaders,
      body: 'GetPullRequestOverrideStateInput',
      response: {
        200: 'GetPullRequestOverrideStateOutput',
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
          'Returns information about whether approval rules have been set aside (overridden) for a pull request, and if so, the Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request.',
        operationId: 'GetPullRequestOverrideState',
      },
    },
  )
