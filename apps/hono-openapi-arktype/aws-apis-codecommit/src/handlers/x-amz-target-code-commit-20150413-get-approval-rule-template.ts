import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  GetApprovalRuleTemplateOutputSchema,
  GetApprovalRuleTemplateInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetApprovalRuleTemplateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate',
  describeRoute({
    operationId: 'GetApprovalRuleTemplate',
    description: 'Returns information about a specified approval rule template.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetApprovalRuleTemplateOutputSchema) } },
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
        description: 'ApprovalRuleTemplateDoesNotExistException',
        content: {
          'application/json': { schema: resolver(ApprovalRuleTemplateDoesNotExistExceptionSchema) },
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
      'x-amz-target': "'CodeCommit_20150413.GetApprovalRuleTemplate'",
    }),
  ),
  validator('json', GetApprovalRuleTemplateInputSchema),
  (c) => { throw new Error('Not implemented') },
)
