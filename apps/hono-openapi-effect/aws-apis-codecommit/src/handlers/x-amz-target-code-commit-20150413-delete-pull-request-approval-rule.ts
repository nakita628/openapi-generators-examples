import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  ApprovalRuleNameRequiredExceptionSchema,
  InvalidApprovalRuleNameExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  DeletePullRequestApprovalRuleOutputSchema,
  DeletePullRequestApprovalRuleInputSchema,
  CannotDeleteApprovalRuleFromTemplateExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule',
  describeRoute({
    operationId: 'DeletePullRequestApprovalRule',
    description:
      'Deletes an approval rule from a specified pull request. Approval rules can be deleted from a pull request only if the pull request is open, and if the approval rule was created specifically for a pull request and not generated from an approval rule template associated with the repository where the pull request was created. You cannot delete an approval rule from a merged or closed pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeletePullRequestApprovalRuleOutputSchema)),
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
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestAlreadyClosedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ApprovalRuleNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApprovalRuleNameRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidApprovalRuleNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApprovalRuleNameExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'CannotDeleteApprovalRuleFromTemplateException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(CannotDeleteApprovalRuleFromTemplateExceptionSchema),
            ),
          },
        },
      },
      '487': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '488': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '491': {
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.DeletePullRequestApprovalRule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeletePullRequestApprovalRuleInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
