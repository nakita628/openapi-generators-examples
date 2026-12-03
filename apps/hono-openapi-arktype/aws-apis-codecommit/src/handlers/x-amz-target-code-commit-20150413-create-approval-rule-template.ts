import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(CreateApprovalRuleTemplateOutputSchema) },
        },
      },
      '480': {
        description: 'ApprovalRuleTemplateNameRequiredException',
        content: {
          'application/json': { schema: resolver(ApprovalRuleTemplateNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidApprovalRuleTemplateNameException',
        content: {
          'application/json': { schema: resolver(InvalidApprovalRuleTemplateNameExceptionSchema) },
        },
      },
      '482': {
        description: 'ApprovalRuleTemplateNameAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(ApprovalRuleTemplateNameAlreadyExistsExceptionSchema),
          },
        },
      },
      '483': {
        description: 'ApprovalRuleTemplateContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(ApprovalRuleTemplateContentRequiredExceptionSchema),
          },
        },
      },
      '484': {
        description: 'InvalidApprovalRuleTemplateContentException',
        content: {
          'application/json': {
            schema: resolver(InvalidApprovalRuleTemplateContentExceptionSchema),
          },
        },
      },
      '485': {
        description: 'InvalidApprovalRuleTemplateDescriptionException',
        content: {
          'application/json': {
            schema: resolver(InvalidApprovalRuleTemplateDescriptionExceptionSchema),
          },
        },
      },
      '486': {
        description: 'NumberOfRuleTemplatesExceededException',
        content: {
          'application/json': { schema: resolver(NumberOfRuleTemplatesExceededExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeCommit_20150413.CreateApprovalRuleTemplate'",
    }),
  ),
  validator('json', CreateApprovalRuleTemplateInputSchema),
  (c) => { throw new Error('Not implemented') },
)
