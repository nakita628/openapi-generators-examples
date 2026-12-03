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
  CommitDoesNotExistExceptionSchema,
  InvalidCommitExceptionSchema,
  PathRequiredExceptionSchema,
  InvalidPathExceptionSchema,
  FileDoesNotExistExceptionSchema,
  FileTooLargeExceptionSchema,
  GetFileOutputSchema,
  GetFileInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetFileHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetFile',
  describeRoute({
    operationId: 'GetFile',
    description: 'Returns the base-64 encoded contents of a specified file and its metadata.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GetFileOutputSchema)) },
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
        description: 'InvalidCommitException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommitExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'CommitDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommitDoesNotExistExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'PathRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PathRequiredExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidPathException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPathExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'FileDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FileDoesNotExistExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '489': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'FileTooLargeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FileTooLargeExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.GetFile'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetFileInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
