import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutRepositoryTriggersOutputSchema)),
          },
        },
      },
      '480': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'RepositoryTriggersListRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RepositoryTriggersListRequiredExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'MaximumRepositoryTriggersExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaximumRepositoryTriggersExceededExceptionSchema),
            ),
          },
        },
      },
      '485': {
        description: 'InvalidRepositoryTriggerNameException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidRepositoryTriggerNameExceptionSchema),
            ),
          },
        },
      },
      '486': {
        description: 'InvalidRepositoryTriggerDestinationArnException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidRepositoryTriggerDestinationArnExceptionSchema),
            ),
          },
        },
      },
      '487': {
        description: 'InvalidRepositoryTriggerRegionException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidRepositoryTriggerRegionExceptionSchema),
            ),
          },
        },
      },
      '488': {
        description: 'InvalidRepositoryTriggerCustomDataException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidRepositoryTriggerCustomDataExceptionSchema),
            ),
          },
        },
      },
      '489': {
        description: 'MaximumBranchesExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MaximumBranchesExceededExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidRepositoryTriggerBranchNameException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidRepositoryTriggerBranchNameExceptionSchema),
            ),
          },
        },
      },
      '491': {
        description: 'InvalidRepositoryTriggerEventsException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidRepositoryTriggerEventsExceptionSchema),
            ),
          },
        },
      },
      '492': {
        description: 'RepositoryTriggerNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RepositoryTriggerNameRequiredExceptionSchema),
            ),
          },
        },
      },
      '493': {
        description: 'RepositoryTriggerDestinationArnRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RepositoryTriggerDestinationArnRequiredExceptionSchema),
            ),
          },
        },
      },
      '494': {
        description: 'RepositoryTriggerBranchNameListRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RepositoryTriggerBranchNameListRequiredExceptionSchema),
            ),
          },
        },
      },
      '495': {
        description: 'RepositoryTriggerEventsListRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RepositoryTriggerEventsListRequiredExceptionSchema),
            ),
          },
        },
      },
      '496': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '497': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('CodeCommit_20150413.PutRepositoryTriggers'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutRepositoryTriggersInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
