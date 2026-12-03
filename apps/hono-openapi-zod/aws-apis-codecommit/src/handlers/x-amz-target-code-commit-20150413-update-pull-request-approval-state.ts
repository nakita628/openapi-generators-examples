import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  InvalidRevisionIdExceptionSchema,
  RevisionIdRequiredExceptionSchema,
  RevisionNotCurrentExceptionSchema,
  UpdatePullRequestApprovalStateInputSchema,
  InvalidApprovalStateExceptionSchema,
  ApprovalStateRequiredExceptionSchema,
  PullRequestCannotBeApprovedByAuthorExceptionSchema,
  MaximumNumberOfApprovalsExceededExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState',
  describeRoute({
    operationId: 'UpdatePullRequestApprovalState',
    description:
      "Updates the state of a user's approval on a pull request. The user is derived from the signed-in account when the request is made.",
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': { schema: resolver(PullRequestDoesNotExistExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidPullRequestIdException',
        content: { 'application/json': { schema: resolver(InvalidPullRequestIdExceptionSchema) } },
      },
      '482': {
        description: 'PullRequestIdRequiredException',
        content: { 'application/json': { schema: resolver(PullRequestIdRequiredExceptionSchema) } },
      },
      '483': {
        description: 'InvalidRevisionIdException',
        content: { 'application/json': { schema: resolver(InvalidRevisionIdExceptionSchema) } },
      },
      '484': {
        description: 'RevisionIdRequiredException',
        content: { 'application/json': { schema: resolver(RevisionIdRequiredExceptionSchema) } },
      },
      '485': {
        description: 'InvalidApprovalStateException',
        content: { 'application/json': { schema: resolver(InvalidApprovalStateExceptionSchema) } },
      },
      '486': {
        description: 'ApprovalStateRequiredException',
        content: { 'application/json': { schema: resolver(ApprovalStateRequiredExceptionSchema) } },
      },
      '487': {
        description: 'PullRequestCannotBeApprovedByAuthorException',
        content: {
          'application/json': {
            schema: resolver(PullRequestCannotBeApprovedByAuthorExceptionSchema),
          },
        },
      },
      '488': {
        description: 'RevisionNotCurrentException',
        content: { 'application/json': { schema: resolver(RevisionNotCurrentExceptionSchema) } },
      },
      '489': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': { schema: resolver(PullRequestAlreadyClosedExceptionSchema) },
        },
      },
      '490': {
        description: 'MaximumNumberOfApprovalsExceededException',
        content: {
          'application/json': { schema: resolver(MaximumNumberOfApprovalsExceededExceptionSchema) },
        },
      },
      '491': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '492': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '493': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '494': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '495': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeCommit_20150413.UpdatePullRequestApprovalState'),
    }),
  ),
  validator('json', UpdatePullRequestApprovalStateInputSchema),
  (c) => { throw new Error('Not implemented') },
)
