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
  InvalidMaxResultsExceptionSchema,
  ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema,
  ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
    describeRoute({
      operationId: 'ListAssociatedApprovalRuleTemplatesForRepository',
      description:
        'Lists all approval rule templates that are associated with a specified repository.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema,
                ),
              ),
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
          description: 'InvalidMaxResultsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidMaxResultsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidContinuationTokenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidContinuationTokenExceptionSchema)),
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
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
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
          'x-amz-target': Schema.Literal(
            'CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
