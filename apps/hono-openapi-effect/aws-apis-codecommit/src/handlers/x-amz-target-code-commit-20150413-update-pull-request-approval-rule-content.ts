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
  ApprovalRuleContentRequiredExceptionSchema,
  InvalidApprovalRuleContentExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  InvalidRuleContentSha256ExceptionSchema,
  UpdatePullRequestApprovalRuleContentOutputSchema,
  UpdatePullRequestApprovalRuleContentInputSchema,
  ApprovalRuleDoesNotExistExceptionSchema,
  CannotModifyApprovalRuleFromTemplateExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent',
    describeRoute({
      operationId: 'UpdatePullRequestApprovalRuleContent',
      description:
        'Updates the structure of an approval rule created specifically for a pull request. For example, you can change the number of required approvers and the approval pool for approvers. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdatePullRequestApprovalRuleContentOutputSchema),
              ),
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
          description: 'ApprovalRuleDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApprovalRuleDoesNotExistExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidRuleContentSha256Exception',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRuleContentSha256ExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ApprovalRuleContentRequiredException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApprovalRuleContentRequiredExceptionSchema),
              ),
            },
          },
        },
        '489': {
          description: 'InvalidApprovalRuleContentException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidApprovalRuleContentExceptionSchema),
              ),
            },
          },
        },
        '490': {
          description: 'CannotModifyApprovalRuleFromTemplateException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CannotModifyApprovalRuleFromTemplateExceptionSchema),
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
          'x-amz-target': Schema.Literal(
            'CodeCommit_20150413.UpdatePullRequestApprovalRuleContent',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdatePullRequestApprovalRuleContentInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
