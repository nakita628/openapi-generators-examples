import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  CreatePullRequestApprovalRuleOutputSchema,
  CreatePullRequestApprovalRuleInputSchema,
  ApprovalRuleNameRequiredExceptionSchema,
  InvalidApprovalRuleNameExceptionSchema,
  ApprovalRuleNameAlreadyExistsExceptionSchema,
  ApprovalRuleContentRequiredExceptionSchema,
  InvalidApprovalRuleContentExceptionSchema,
  NumberOfRulesExceededExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule',
  describeRoute({
    operationId: 'CreatePullRequestApprovalRule',
    description: 'Creates an approval rule for a pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreatePullRequestApprovalRuleOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApprovalRuleNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApprovalRuleNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidApprovalRuleNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApprovalRuleNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ApprovalRuleNameAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ApprovalRuleNameAlreadyExistsExceptionSchema),
            ),
          },
        },
      },
      '483': {
        description: 'ApprovalRuleContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApprovalRuleContentRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidApprovalRuleContentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApprovalRuleContentExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'NumberOfRulesExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NumberOfRulesExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidPullRequestIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'PullRequestIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestIdRequiredExceptionSchema)),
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
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '491': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '494': {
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.CreatePullRequestApprovalRule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreatePullRequestApprovalRuleInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
