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
  EvaluatePullRequestApprovalRulesOutputSchema,
  EvaluatePullRequestApprovalRulesInputSchema,
  InvalidRevisionIdExceptionSchema,
  RevisionIdRequiredExceptionSchema,
  RevisionNotCurrentExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules',
  describeRoute({
    operationId: 'EvaluatePullRequestApprovalRules',
    description:
      'Evaluates whether a pull request has met all the conditions specified in its associated approval rules.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(EvaluatePullRequestApprovalRulesOutputSchema) },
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
        description: 'InvalidRevisionIdException',
        content: { 'application/json': { schema: resolver(InvalidRevisionIdExceptionSchema) } },
      },
      '484': {
        description: 'RevisionIdRequiredException',
        content: { 'application/json': { schema: resolver(RevisionIdRequiredExceptionSchema) } },
      },
      '485': {
        description: 'RevisionNotCurrentException',
        content: { 'application/json': { schema: resolver(RevisionNotCurrentExceptionSchema) } },
      },
      '486': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '487': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '488': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '489': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '490': {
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
      'x-amz-target': z.literal('CodeCommit_20150413.EvaluatePullRequestApprovalRules'),
    }),
  ),
  validator('json', EvaluatePullRequestApprovalRulesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
