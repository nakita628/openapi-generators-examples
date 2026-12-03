import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeCommit_20150413.GetApprovalRuleTemplate'),
    }),
  ),
  validator('json', GetApprovalRuleTemplateInputSchema),
  (c) => { throw new Error('Not implemented') },
)
