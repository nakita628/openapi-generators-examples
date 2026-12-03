import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  ApprovalRuleTemplateContentRequiredExceptionSchema,
  InvalidApprovalRuleTemplateContentExceptionSchema,
  UpdateApprovalRuleTemplateContentOutputSchema,
  UpdateApprovalRuleTemplateContentInputSchema,
  InvalidRuleContentSha256ExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent',
  describeRoute({
    operationId: 'UpdateApprovalRuleTemplateContent',
    description:
      'Updates the content of an approval rule template. You can change the number of required approvals, the membership of the approval rule, and whether an approval pool is defined.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateApprovalRuleTemplateContentOutputSchema) },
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
        description: 'InvalidApprovalRuleTemplateContentException',
        content: {
          'application/json': {
            schema: resolver(InvalidApprovalRuleTemplateContentExceptionSchema),
          },
        },
      },
      '484': {
        description: 'InvalidRuleContentSha256Exception',
        content: {
          'application/json': { schema: resolver(InvalidRuleContentSha256ExceptionSchema) },
        },
      },
      '485': {
        description: 'ApprovalRuleTemplateContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(ApprovalRuleTemplateContentRequiredExceptionSchema),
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
      'x-amz-target': z.literal('CodeCommit_20150413.UpdateApprovalRuleTemplateContent'),
    }),
  ),
  validator('json', UpdateApprovalRuleTemplateContentInputSchema),
  (c) => { throw new Error('Not implemented') },
)
