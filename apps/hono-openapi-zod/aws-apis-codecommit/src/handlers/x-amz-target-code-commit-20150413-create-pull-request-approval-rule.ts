import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  CreatePullRequestApprovalRuleOutputSchema,
  CreatePullRequestApprovalRuleInputSchema,
  ApprovalRuleNameRequiredExceptionSchema,
  InvalidApprovalRuleNameExceptionSchema,
  ApprovalRuleNameAlreadyExistsExceptionSchema,
  ApprovalRuleContentRequiredExceptionSchema,
  InvalidApprovalRuleContentExceptionSchema,
  NumberOfRulesExceededExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule',
  describeRoute({
    operationId: 'CreatePullRequestApprovalRule',
    description: 'Creates an approval rule for a pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreatePullRequestApprovalRuleOutputSchema) },
        },
      },
      '480': {
        description: 'ApprovalRuleNameRequiredException',
        content: {
          'application/json': { schema: resolver(ApprovalRuleNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidApprovalRuleNameException',
        content: {
          'application/json': { schema: resolver(InvalidApprovalRuleNameExceptionSchema) },
        },
      },
      '482': {
        description: 'ApprovalRuleNameAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(ApprovalRuleNameAlreadyExistsExceptionSchema) },
        },
      },
      '483': {
        description: 'ApprovalRuleContentRequiredException',
        content: {
          'application/json': { schema: resolver(ApprovalRuleContentRequiredExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidApprovalRuleContentException',
        content: {
          'application/json': { schema: resolver(InvalidApprovalRuleContentExceptionSchema) },
        },
      },
      '485': {
        description: 'NumberOfRulesExceededException',
        content: { 'application/json': { schema: resolver(NumberOfRulesExceededExceptionSchema) } },
      },
      '486': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': { schema: resolver(PullRequestDoesNotExistExceptionSchema) },
        },
      },
      '487': {
        description: 'InvalidPullRequestIdException',
        content: { 'application/json': { schema: resolver(InvalidPullRequestIdExceptionSchema) } },
      },
      '488': {
        description: 'PullRequestIdRequiredException',
        content: { 'application/json': { schema: resolver(PullRequestIdRequiredExceptionSchema) } },
      },
      '489': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': { schema: resolver(PullRequestAlreadyClosedExceptionSchema) },
        },
      },
      '490': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '491': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '492': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '493': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '494': {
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
      'x-amz-target': z.literal('CodeCommit_20150413.CreatePullRequestApprovalRule'),
    }),
  ),
  validator('json', CreatePullRequestApprovalRuleInputSchema),
  (c) => { throw new Error('Not implemented') },
)
