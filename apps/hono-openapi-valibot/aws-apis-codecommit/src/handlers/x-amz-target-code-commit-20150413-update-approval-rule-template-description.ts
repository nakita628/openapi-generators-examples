import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  InvalidApprovalRuleTemplateDescriptionExceptionSchema,
  UpdateApprovalRuleTemplateDescriptionOutputSchema,
  UpdateApprovalRuleTemplateDescriptionInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription',
    describeRoute({
      operationId: 'UpdateApprovalRuleTemplateDescription',
      description: 'Updates the description for a specified approval rule template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(UpdateApprovalRuleTemplateDescriptionOutputSchema),
            },
          },
        },
        '480': {
          description: 'InvalidApprovalRuleTemplateNameException',
          content: {
            'application/json': {
              schema: resolver(InvalidApprovalRuleTemplateNameExceptionSchema),
            },
          },
        },
        '481': {
          description: 'ApprovalRuleTemplateNameRequiredException',
          content: {
            'application/json': {
              schema: resolver(ApprovalRuleTemplateNameRequiredExceptionSchema),
            },
          },
        },
        '482': {
          description: 'ApprovalRuleTemplateDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(ApprovalRuleTemplateDoesNotExistExceptionSchema),
            },
          },
        },
        '483': {
          description: 'InvalidApprovalRuleTemplateDescriptionException',
          content: {
            'application/json': {
              schema: resolver(InvalidApprovalRuleTemplateDescriptionExceptionSchema),
            },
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
        'x-amz-target': v.literal('CodeCommit_20150413.UpdateApprovalRuleTemplateDescription'),
      }),
    ),
    validator('json', UpdateApprovalRuleTemplateDescriptionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
