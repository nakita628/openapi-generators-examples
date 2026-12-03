import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  PutRepositoryTriggersOutputSchema,
  PutRepositoryTriggersInputSchema,
  RepositoryTriggersListRequiredExceptionSchema,
  MaximumRepositoryTriggersExceededExceptionSchema,
  InvalidRepositoryTriggerNameExceptionSchema,
  InvalidRepositoryTriggerDestinationArnExceptionSchema,
  InvalidRepositoryTriggerRegionExceptionSchema,
  InvalidRepositoryTriggerCustomDataExceptionSchema,
  MaximumBranchesExceededExceptionSchema,
  InvalidRepositoryTriggerBranchNameExceptionSchema,
  InvalidRepositoryTriggerEventsExceptionSchema,
  RepositoryTriggerNameRequiredExceptionSchema,
  RepositoryTriggerDestinationArnRequiredExceptionSchema,
  RepositoryTriggerBranchNameListRequiredExceptionSchema,
  RepositoryTriggerEventsListRequiredExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413PutRepositoryTriggersHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers',
  describeRoute({
    operationId: 'PutRepositoryTriggers',
    description: 'Replaces all triggers for a repository. Used to create or delete triggers.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutRepositoryTriggersOutputSchema) } },
      },
      '480': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '481': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '483': {
        description: 'RepositoryTriggersListRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryTriggersListRequiredExceptionSchema) },
        },
      },
      '484': {
        description: 'MaximumRepositoryTriggersExceededException',
        content: {
          'application/json': {
            schema: resolver(MaximumRepositoryTriggersExceededExceptionSchema),
          },
        },
      },
      '485': {
        description: 'InvalidRepositoryTriggerNameException',
        content: {
          'application/json': { schema: resolver(InvalidRepositoryTriggerNameExceptionSchema) },
        },
      },
      '486': {
        description: 'InvalidRepositoryTriggerDestinationArnException',
        content: {
          'application/json': {
            schema: resolver(InvalidRepositoryTriggerDestinationArnExceptionSchema),
          },
        },
      },
      '487': {
        description: 'InvalidRepositoryTriggerRegionException',
        content: {
          'application/json': { schema: resolver(InvalidRepositoryTriggerRegionExceptionSchema) },
        },
      },
      '488': {
        description: 'InvalidRepositoryTriggerCustomDataException',
        content: {
          'application/json': {
            schema: resolver(InvalidRepositoryTriggerCustomDataExceptionSchema),
          },
        },
      },
      '489': {
        description: 'MaximumBranchesExceededException',
        content: {
          'application/json': { schema: resolver(MaximumBranchesExceededExceptionSchema) },
        },
      },
      '490': {
        description: 'InvalidRepositoryTriggerBranchNameException',
        content: {
          'application/json': {
            schema: resolver(InvalidRepositoryTriggerBranchNameExceptionSchema),
          },
        },
      },
      '491': {
        description: 'InvalidRepositoryTriggerEventsException',
        content: {
          'application/json': { schema: resolver(InvalidRepositoryTriggerEventsExceptionSchema) },
        },
      },
      '492': {
        description: 'RepositoryTriggerNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryTriggerNameRequiredExceptionSchema) },
        },
      },
      '493': {
        description: 'RepositoryTriggerDestinationArnRequiredException',
        content: {
          'application/json': {
            schema: resolver(RepositoryTriggerDestinationArnRequiredExceptionSchema),
          },
        },
      },
      '494': {
        description: 'RepositoryTriggerBranchNameListRequiredException',
        content: {
          'application/json': {
            schema: resolver(RepositoryTriggerBranchNameListRequiredExceptionSchema),
          },
        },
      },
      '495': {
        description: 'RepositoryTriggerEventsListRequiredException',
        content: {
          'application/json': {
            schema: resolver(RepositoryTriggerEventsListRequiredExceptionSchema),
          },
        },
      },
      '496': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '497': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '498': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '499': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '500': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeCommit_20150413.PutRepositoryTriggers'",
    }),
  ),
  validator('json', PutRepositoryTriggersInputSchema),
  (c) => { throw new Error('Not implemented') },
)
