import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeCommit_20150413.GetApprovalRuleTemplate'),
    }),
  ),
  validator('json', GetApprovalRuleTemplateInputSchema),
  (c) => { throw new Error('Not implemented') },
)
