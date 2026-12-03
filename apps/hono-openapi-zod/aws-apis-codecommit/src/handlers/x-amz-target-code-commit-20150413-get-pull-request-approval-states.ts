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
  InvalidRevisionIdExceptionSchema,
  RevisionIdRequiredExceptionSchema,
  GetPullRequestApprovalStatesOutputSchema,
  GetPullRequestApprovalStatesInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetPullRequestApprovalStatesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates',
  describeRoute({
    operationId: 'GetPullRequestApprovalStates',
    description:
      'Gets information about the approval states for a specified pull request. Approval states only apply to pull requests that have one or more approval rules applied to them.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetPullRequestApprovalStatesOutputSchema) },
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
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '486': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '487': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '488': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '489': {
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
      'x-amz-target': z.literal('CodeCommit_20150413.GetPullRequestApprovalStates'),
    }),
  ),
  validator('json', GetPullRequestApprovalStatesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
