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
  PullRequestAlreadyClosedExceptionSchema,
  InvalidRevisionIdExceptionSchema,
  RevisionIdRequiredExceptionSchema,
  RevisionNotCurrentExceptionSchema,
  UpdatePullRequestApprovalStateInputSchema,
  InvalidApprovalStateExceptionSchema,
  ApprovalStateRequiredExceptionSchema,
  PullRequestCannotBeApprovedByAuthorExceptionSchema,
  MaximumNumberOfApprovalsExceededExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState',
  describeRoute({
    operationId: 'UpdatePullRequestApprovalState',
    description:
      "Updates the state of a user's approval on a pull request. The user is derived from the signed-in account when the request is made.",
    responses: {
      '200': { description: 'Success' },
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
        description: 'InvalidApprovalStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApprovalStateExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ApprovalStateRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApprovalStateRequiredExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'PullRequestCannotBeApprovedByAuthorException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(PullRequestCannotBeApprovedByAuthorExceptionSchema),
            ),
          },
        },
      },
      '488': {
        description: 'RevisionNotCurrentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RevisionNotCurrentExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestAlreadyClosedExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'MaximumNumberOfApprovalsExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaximumNumberOfApprovalsExceededExceptionSchema),
            ),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.UpdatePullRequestApprovalState'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdatePullRequestApprovalStateInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
