import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidContinuationTokenExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  DescribePullRequestEventsOutputSchema,
  DescribePullRequestEventsInputSchema,
  InvalidPullRequestEventTypeExceptionSchema,
  InvalidActorArnExceptionSchema,
  ActorDoesNotExistExceptionSchema,
  InvalidMaxResultsExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413DescribePullRequestEventsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents',
  describeRoute({
    operationId: 'DescribePullRequestEvents',
    description: 'Returns information about one or more pull request events.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribePullRequestEventsOutputSchema) },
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
        description: 'InvalidPullRequestEventTypeException',
        content: {
          'application/json': { schema: resolver(InvalidPullRequestEventTypeExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidActorArnException',
        content: { 'application/json': { schema: resolver(InvalidActorArnExceptionSchema) } },
      },
      '485': {
        description: 'ActorDoesNotExistException',
        content: { 'application/json': { schema: resolver(ActorDoesNotExistExceptionSchema) } },
      },
      '486': {
        description: 'InvalidMaxResultsException',
        content: { 'application/json': { schema: resolver(InvalidMaxResultsExceptionSchema) } },
      },
      '487': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': { schema: resolver(InvalidContinuationTokenExceptionSchema) },
        },
      },
      '488': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '489': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '490': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '491': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '492': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('CodeCommit_20150413.DescribePullRequestEvents'),
    }),
  ),
  validator('json', DescribePullRequestEventsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
