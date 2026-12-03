import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeCommit_20150413.UpdateApprovalRuleTemplateName'",
    }),
  ),
  validator('json', UpdateApprovalRuleTemplateNameInputSchema),
  (c) => { throw new Error('Not implemented') },
)
