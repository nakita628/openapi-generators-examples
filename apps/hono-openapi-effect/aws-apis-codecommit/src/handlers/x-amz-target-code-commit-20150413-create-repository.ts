import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  CreateRepositoryOutputSchema,
  CreateRepositoryInputSchema,
  RepositoryNameExistsExceptionSchema,
  InvalidRepositoryDescriptionExceptionSchema,
  RepositoryLimitExceededExceptionSchema,
  InvalidTagsMapExceptionSchema,
  TooManyTagsExceptionSchema,
  InvalidSystemTagUsageExceptionSchema,
  TagPolicyExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413CreateRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateRepository',
  describeRoute({
    operationId: 'CreateRepository',
    description: 'Creates a new, empty repository.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateRepositoryOutputSchema)),
          },
        },
      },
      '480': {
        description: 'RepositoryNameExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryNameExistsExceptionSchema)),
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
        description: 'InvalidRepositoryDescriptionException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidRepositoryDescriptionExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'RepositoryLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '486': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidTagsMapException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTagsMapExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'TooManyTagsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidSystemTagUsageException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidSystemTagUsageExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'TagPolicyException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagPolicyExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.CreateRepository'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateRepositoryInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
