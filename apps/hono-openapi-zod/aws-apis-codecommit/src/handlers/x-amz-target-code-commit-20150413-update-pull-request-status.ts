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
  InvalidPullRequestStatusExceptionSchema,
  UpdatePullRequestStatusOutputSchema,
  UpdatePullRequestStatusInputSchema,
  InvalidPullRequestStatusUpdateExceptionSchema,
  PullRequestStatusRequiredExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UpdatePullRequestStatusHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus',
  describeRoute({
    operationId: 'UpdatePullRequestStatus',
    description: 'Updates the status of a pull request. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdatePullRequestStatusOutputSchema) } },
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
        description: 'InvalidPullRequestStatusUpdateException',
        content: {
          'application/json': { schema: resolver(InvalidPullRequestStatusUpdateExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidPullRequestStatusException',
        content: {
          'application/json': { schema: resolver(InvalidPullRequestStatusExceptionSchema) },
        },
      },
      '485': {
        description: 'PullRequestStatusRequiredException',
        content: {
          'application/json': { schema: resolver(PullRequestStatusRequiredExceptionSchema) },
        },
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
      'x-amz-target': z.literal('CodeCommit_20150413.UpdatePullRequestStatus'),
    }),
  ),
  validator('json', UpdatePullRequestStatusInputSchema),
  (c) => { throw new Error('Not implemented') },
)
