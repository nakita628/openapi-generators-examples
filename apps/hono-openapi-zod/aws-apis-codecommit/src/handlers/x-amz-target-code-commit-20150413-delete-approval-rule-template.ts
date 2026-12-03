import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeCommit_20150413.DeleteApprovalRuleTemplate'),
    }),
  ),
  validator('json', DeleteApprovalRuleTemplateInputSchema),
  (c) => { throw new Error('Not implemented') },
)
