import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  DeleteApprovalRuleTemplateOutputSchema,
  DeleteApprovalRuleTemplateInputSchema,
  ApprovalRuleTemplateInUseExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate',
  describeRoute({
    operationId: 'DeleteApprovalRuleTemplate',
    description:
      'Deletes a specified approval rule template. Deleting a template does not remove approval rules on pull requests already created with the template.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteApprovalRuleTemplateOutputSchema) },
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
        description: 'ApprovalRuleTemplateInUseException',
        content: {
          'application/json': { schema: resolver(ApprovalRuleTemplateInUseExceptionSchema) },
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
      'x-amz-target': "'CodeCommit_20150413.DeleteApprovalRuleTemplate'",
    }),
  ),
  validator('json', DeleteApprovalRuleTemplateInputSchema),
  (c) => { throw new Error('Not implemented') },
)
