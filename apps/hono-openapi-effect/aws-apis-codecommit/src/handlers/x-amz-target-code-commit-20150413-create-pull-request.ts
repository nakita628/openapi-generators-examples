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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreatePullRequestOutputSchema)),
          },
        },
      },
      '480': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ClientRequestTokenRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientRequestTokenRequiredExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidClientRequestTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidClientRequestTokenExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'IdempotencyParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(IdempotencyParameterMismatchExceptionSchema),
            ),
          },
        },
      },
      '491': {
        description: 'ReferenceNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReferenceNameRequiredExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidReferenceNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidReferenceNameExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'ReferenceDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReferenceDoesNotExistExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'ReferenceTypeNotSupportedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReferenceTypeNotSupportedExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'TitleRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TitleRequiredExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'InvalidTitleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTitleExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'InvalidDescriptionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDescriptionExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'TargetsRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TargetsRequiredExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'InvalidTargetsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTargetsExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'TargetRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TargetRequiredExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'InvalidTargetException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTargetExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'MultipleRepositoriesInPullRequestException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MultipleRepositoriesInPullRequestExceptionSchema),
            ),
          },
        },
      },
      '503': {
        description: 'MaximumOpenPullRequestsExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaximumOpenPullRequestsExceededExceptionSchema),
            ),
          },
        },
      },
      '504': {
        description: 'SourceAndDestinationAreSameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SourceAndDestinationAreSameExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.CreatePullRequest'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreatePullRequestInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
