import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  CreateApprovalRuleTemplateOutputSchema,
  CreateApprovalRuleTemplateInputSchema,
  ApprovalRuleTemplateNameAlreadyExistsExceptionSchema,
  ApprovalRuleTemplateContentRequiredExceptionSchema,
  InvalidApprovalRuleTemplateContentExceptionSchema,
  InvalidApprovalRuleTemplateDescriptionExceptionSchema,
  NumberOfRuleTemplatesExceededExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413CreateApprovalRuleTemplateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate',
  describeRoute({
    operationId: 'CreateApprovalRuleTemplate',
    description:
      'Creates a template for approval rules that can then be associated with one or more repositories in your AWS account. When you associate a template with a repository, AWS CodeCommit creates an approval rule that matches the conditions of the template for all pull requests that meet the conditions of the template. For more information, see <a>AssociateApprovalRuleTemplateWithRepository</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateApprovalRuleTemplateOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApprovalRuleTemplateNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ApprovalRuleTemplateNameRequiredExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'InvalidApprovalRuleTemplateNameException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidApprovalRuleTemplateNameExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'ApprovalRuleTemplateNameAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ApprovalRuleTemplateNameAlreadyExistsExceptionSchema),
            ),
          },
        },
      },
      '483': {
        description: 'ApprovalRuleTemplateContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ApprovalRuleTemplateContentRequiredExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'InvalidApprovalRuleTemplateContentException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidApprovalRuleTemplateContentExceptionSchema),
            ),
          },
        },
      },
      '485': {
        description: 'InvalidApprovalRuleTemplateDescriptionException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidApprovalRuleTemplateDescriptionExceptionSchema),
            ),
          },
        },
      },
      '486': {
        description: 'NumberOfRuleTemplatesExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NumberOfRuleTemplatesExceededExceptionSchema),
            ),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.CreateApprovalRuleTemplate'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateApprovalRuleTemplateInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
