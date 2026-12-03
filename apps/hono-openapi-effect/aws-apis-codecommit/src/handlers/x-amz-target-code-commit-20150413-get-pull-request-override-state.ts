import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  InvalidRevisionIdExceptionSchema,
  RevisionIdRequiredExceptionSchema,
  GetPullRequestOverrideStateOutputSchema,
  GetPullRequestOverrideStateInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetPullRequestOverrideStateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState',
  describeRoute({
    operationId: 'GetPullRequestOverrideState',
    description:
      'Returns information about whether approval rules have been set aside (overridden) for a pull request, and if so, the Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetPullRequestOverrideStateOutputSchema)),
          },
        },
      },
      '480': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidPullRequestIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PullRequestIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestIdRequiredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidRevisionIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRevisionIdExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'RevisionIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RevisionIdRequiredExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.GetPullRequestOverrideState'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetPullRequestOverrideStateInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
