import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  ApprovalRuleNameRequiredExceptionSchema,
  InvalidApprovalRuleNameExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  DeletePullRequestApprovalRuleOutputSchema,
  DeletePullRequestApprovalRuleInputSchema,
  CannotDeleteApprovalRuleFromTemplateExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule',
  describeRoute({
    operationId: 'DeletePullRequestApprovalRule',
    description:
      'Deletes an approval rule from a specified pull request. Approval rules can be deleted from a pull request only if the pull request is open, and if the approval rule was created specifically for a pull request and not generated from an approval rule template associated with the repository where the pull request was created. You cannot delete an approval rule from a merged or closed pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeletePullRequestApprovalRuleOutputSchema) },
        },
      },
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
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': { schema: resolver(PullRequestAlreadyClosedExceptionSchema) },
        },
      },
      '484': {
        description: 'ApprovalRuleNameRequiredException',
        content: {
          'application/json': { schema: resolver(ApprovalRuleNameRequiredExceptionSchema) },
        },
      },
      '485': {
        description: 'InvalidApprovalRuleNameException',
        content: {
          'application/json': { schema: resolver(InvalidApprovalRuleNameExceptionSchema) },
        },
      },
      '486': {
        description: 'CannotDeleteApprovalRuleFromTemplateException',
        content: {
          'application/json': {
            schema: resolver(CannotDeleteApprovalRuleFromTemplateExceptionSchema),
          },
        },
      },
      '487': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '488': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '489': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '490': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '491': {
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
      'x-amz-target': z.literal('CodeCommit_20150413.DeletePullRequestApprovalRule'),
    }),
  ),
  validator('json', DeletePullRequestApprovalRuleInputSchema),
  (c) => { throw new Error('Not implemented') },
)
