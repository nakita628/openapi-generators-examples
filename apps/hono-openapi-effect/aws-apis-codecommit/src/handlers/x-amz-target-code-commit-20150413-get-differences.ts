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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetDifferencesOutputSchema)),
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
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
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
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidContinuationTokenExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidMaxResultsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidMaxResultsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidCommitIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommitIdExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'CommitRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitRequiredExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidCommitException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommitExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'CommitDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitDoesNotExistExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidPathException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPathExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'PathDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PathDoesNotExistExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '492': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '495': {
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
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.GetDifferences'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetDifferencesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
