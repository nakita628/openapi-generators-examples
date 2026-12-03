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
  ApprovalRuleContentRequiredExceptionSchema,
  InvalidApprovalRuleContentExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  InvalidRuleContentSha256ExceptionSchema,
  UpdatePullRequestApprovalRuleContentOutputSchema,
  UpdatePullRequestApprovalRuleContentInputSchema,
  ApprovalRuleDoesNotExistExceptionSchema,
  CannotModifyApprovalRuleFromTemplateExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent',
    describeRoute({
      operationId: 'UpdatePullRequestApprovalRuleContent',
      description:
        'Updates the structure of an approval rule created specifically for a pull request. For example, you can change the number of required approvers and the approval pool for approvers. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(UpdatePullRequestApprovalRuleContentOutputSchema),
            },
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
          content: {
            'application/json': { schema: resolver(InvalidPullRequestIdExceptionSchema) },
          },
        },
        '482': {
          description: 'PullRequestIdRequiredException',
          content: {
            'application/json': { schema: resolver(PullRequestIdRequiredExceptionSchema) },
          },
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
          description: 'ApprovalRuleDoesNotExistException',
          content: {
            'application/json': { schema: resolver(ApprovalRuleDoesNotExistExceptionSchema) },
          },
        },
        '487': {
          description: 'InvalidRuleContentSha256Exception',
          content: {
            'application/json': { schema: resolver(InvalidRuleContentSha256ExceptionSchema) },
          },
        },
        '488': {
          description: 'ApprovalRuleContentRequiredException',
          content: {
            'application/json': { schema: resolver(ApprovalRuleContentRequiredExceptionSchema) },
          },
        },
        '489': {
          description: 'InvalidApprovalRuleContentException',
          content: {
            'application/json': { schema: resolver(InvalidApprovalRuleContentExceptionSchema) },
          },
        },
        '490': {
          description: 'CannotModifyApprovalRuleFromTemplateException',
          content: {
            'application/json': {
              schema: resolver(CannotModifyApprovalRuleFromTemplateExceptionSchema),
            },
          },
        },
        '491': {
          description: 'EncryptionIntegrityChecksFailedException',
          content: {
            'application/json': {
              schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema),
            },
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
          content: {
            'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) },
          },
        },
        '494': {
          description: 'EncryptionKeyNotFoundException',
          content: {
            'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) },
          },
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
        'x-amz-target': z.literal('CodeCommit_20150413.UpdatePullRequestApprovalRuleContent'),
      }),
    ),
    validator('json', UpdatePullRequestApprovalRuleContentInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
