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
  CommitRequiredExceptionSchema,
  CommitDoesNotExistExceptionSchema,
  InvalidCommitExceptionSchema,
  InvalidCommitIdExceptionSchema,
  InvalidPathExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  GetDifferencesOutputSchema,
  GetDifferencesInputSchema,
  PathDoesNotExistExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetDifferencesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetDifferences',
  describeRoute({
    operationId: 'GetDifferences',
    description:
      'Returns information about the differences in a valid commit specifier (such as a branch, tag, HEAD, commit ID, or other fully qualified reference). Results can be limited to a specified path.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDifferencesOutputSchema) } },
      },
      '480': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '483': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': { schema: resolver(InvalidContinuationTokenExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidMaxResultsException',
        content: { 'application/json': { schema: resolver(InvalidMaxResultsExceptionSchema) } },
      },
      '485': {
        description: 'InvalidCommitIdException',
        content: { 'application/json': { schema: resolver(InvalidCommitIdExceptionSchema) } },
      },
      '486': {
        description: 'CommitRequiredException',
        content: { 'application/json': { schema: resolver(CommitRequiredExceptionSchema) } },
      },
      '487': {
        description: 'InvalidCommitException',
        content: { 'application/json': { schema: resolver(InvalidCommitExceptionSchema) } },
      },
      '488': {
        description: 'CommitDoesNotExistException',
        content: { 'application/json': { schema: resolver(CommitDoesNotExistExceptionSchema) } },
      },
      '489': {
        description: 'InvalidPathException',
        content: { 'application/json': { schema: resolver(InvalidPathExceptionSchema) } },
      },
      '490': {
        description: 'PathDoesNotExistException',
        content: { 'application/json': { schema: resolver(PathDoesNotExistExceptionSchema) } },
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
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('CodeCommit_20150413.GetDifferences'),
    }),
  ),
  validator('json', GetDifferencesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
