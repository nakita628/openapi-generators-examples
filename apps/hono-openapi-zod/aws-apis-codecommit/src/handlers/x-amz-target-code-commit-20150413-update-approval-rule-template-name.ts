import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  ApprovalRuleTemplateNameAlreadyExistsExceptionSchema,
  UpdateApprovalRuleTemplateNameOutputSchema,
  UpdateApprovalRuleTemplateNameInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName',
  describeRoute({
    operationId: 'UpdateApprovalRuleTemplateName',
    description: 'Updates the name of a specified approval rule template.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateApprovalRuleTemplateNameOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidApprovalRuleTemplateNameException',
        content: {
          'application/json': { schema: resolver(InvalidApprovalRuleTemplateNameExceptionSchema) },
        },
      },
      '481': {
        description: 'ApprovalRuleTemplateNameRequiredException',
        content: {
          'application/json': { schema: resolver(ApprovalRuleTemplateNameRequiredExceptionSchema) },
        },
      },
      '482': {
        description: 'ApprovalRuleTemplateDoesNotExistException',
        content: {
          'application/json': { schema: resolver(ApprovalRuleTemplateDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'ApprovalRuleTemplateNameAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(ApprovalRuleTemplateNameAlreadyExistsExceptionSchema),
          },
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
      'x-amz-target': z.literal('CodeCommit_20150413.UpdateApprovalRuleTemplateName'),
    }),
  ),
  validator('json', UpdateApprovalRuleTemplateNameInputSchema),
  (c) => { throw new Error('Not implemented') },
)
