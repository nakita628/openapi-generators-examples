import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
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
  TestRepositoryTriggersOutputSchema,
  TestRepositoryTriggersInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413TestRepositoryTriggersHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers',
  describeRoute({
    operationId: 'TestRepositoryTriggers',
    description:
      'Tests the functionality of repository triggers by sending information to the trigger target. If real data is available in the repository, the test sends data from the last commit. If no data is available, sample data is generated.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TestRepositoryTriggersOutputSchema) } },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeCommit_20150413.TestRepositoryTriggers'),
    }),
  ),
  validator('json', TestRepositoryTriggersInputSchema),
  (c) => { throw new Error('Not implemented') },
)
