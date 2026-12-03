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
  CreatePullRequestOutputSchema,
  CreatePullRequestInputSchema,
  ClientRequestTokenRequiredExceptionSchema,
  InvalidClientRequestTokenExceptionSchema,
  IdempotencyParameterMismatchExceptionSchema,
  ReferenceNameRequiredExceptionSchema,
  InvalidReferenceNameExceptionSchema,
  ReferenceDoesNotExistExceptionSchema,
  ReferenceTypeNotSupportedExceptionSchema,
  TitleRequiredExceptionSchema,
  InvalidTitleExceptionSchema,
  InvalidDescriptionExceptionSchema,
  TargetsRequiredExceptionSchema,
  InvalidTargetsExceptionSchema,
  TargetRequiredExceptionSchema,
  InvalidTargetExceptionSchema,
  MultipleRepositoriesInPullRequestExceptionSchema,
  MaximumOpenPullRequestsExceededExceptionSchema,
  SourceAndDestinationAreSameExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413CreatePullRequestHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequest',
  describeRoute({
    operationId: 'CreatePullRequest',
    description: 'Creates a pull request in the specified repository.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreatePullRequestOutputSchema) } },
      },
      '480': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '482': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '484': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '485': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '486': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '487': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
      '488': {
        description: 'ClientRequestTokenRequiredException',
        content: {
          'application/json': { schema: resolver(ClientRequestTokenRequiredExceptionSchema) },
        },
      },
      '489': {
        description: 'InvalidClientRequestTokenException',
        content: {
          'application/json': { schema: resolver(InvalidClientRequestTokenExceptionSchema) },
        },
      },
      '490': {
        description: 'IdempotencyParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotencyParameterMismatchExceptionSchema) },
        },
      },
      '491': {
        description: 'ReferenceNameRequiredException',
        content: { 'application/json': { schema: resolver(ReferenceNameRequiredExceptionSchema) } },
      },
      '492': {
        description: 'InvalidReferenceNameException',
        content: { 'application/json': { schema: resolver(InvalidReferenceNameExceptionSchema) } },
      },
      '493': {
        description: 'ReferenceDoesNotExistException',
        content: { 'application/json': { schema: resolver(ReferenceDoesNotExistExceptionSchema) } },
      },
      '494': {
        description: 'ReferenceTypeNotSupportedException',
        content: {
          'application/json': { schema: resolver(ReferenceTypeNotSupportedExceptionSchema) },
        },
      },
      '495': {
        description: 'TitleRequiredException',
        content: { 'application/json': { schema: resolver(TitleRequiredExceptionSchema) } },
      },
      '496': {
        description: 'InvalidTitleException',
        content: { 'application/json': { schema: resolver(InvalidTitleExceptionSchema) } },
      },
      '497': {
        description: 'InvalidDescriptionException',
        content: { 'application/json': { schema: resolver(InvalidDescriptionExceptionSchema) } },
      },
      '498': {
        description: 'TargetsRequiredException',
        content: { 'application/json': { schema: resolver(TargetsRequiredExceptionSchema) } },
      },
      '499': {
        description: 'InvalidTargetsException',
        content: { 'application/json': { schema: resolver(InvalidTargetsExceptionSchema) } },
      },
      '500': {
        description: 'TargetRequiredException',
        content: { 'application/json': { schema: resolver(TargetRequiredExceptionSchema) } },
      },
      '501': {
        description: 'InvalidTargetException',
        content: { 'application/json': { schema: resolver(InvalidTargetExceptionSchema) } },
      },
      '502': {
        description: 'MultipleRepositoriesInPullRequestException',
        content: {
          'application/json': {
            schema: resolver(MultipleRepositoriesInPullRequestExceptionSchema),
          },
        },
      },
      '503': {
        description: 'MaximumOpenPullRequestsExceededException',
        content: {
          'application/json': { schema: resolver(MaximumOpenPullRequestsExceededExceptionSchema) },
        },
      },
      '504': {
        description: 'SourceAndDestinationAreSameException',
        content: {
          'application/json': { schema: resolver(SourceAndDestinationAreSameExceptionSchema) },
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
      'x-amz-target': z.literal('CodeCommit_20150413.CreatePullRequest'),
    }),
  ),
  validator('json', CreatePullRequestInputSchema),
  (c) => { throw new Error('Not implemented') },
)
