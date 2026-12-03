import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidContinuationTokenExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  ListPullRequestsOutputSchema,
  ListPullRequestsInputSchema,
  InvalidPullRequestStatusExceptionSchema,
  InvalidAuthorArnExceptionSchema,
  AuthorDoesNotExistExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413ListPullRequestsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListPullRequests',
  describeRoute({
    operationId: 'ListPullRequests',
    description:
      'Returns a list of pull requests for a specified repository. The return list can be refined by pull request status or pull request author ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPullRequestsOutputSchema) } },
      },
      '480': {
        description: 'InvalidPullRequestStatusException',
        content: {
          'application/json': { schema: resolver(InvalidPullRequestStatusExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidAuthorArnException',
        content: { 'application/json': { schema: resolver(InvalidAuthorArnExceptionSchema) } },
      },
      '482': {
        description: 'AuthorDoesNotExistException',
        content: { 'application/json': { schema: resolver(AuthorDoesNotExistExceptionSchema) } },
      },
      '483': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '485': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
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
      'x-amz-target': z.literal('CodeCommit_20150413.ListPullRequests'),
    }),
  ),
  validator('json', ListPullRequestsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
