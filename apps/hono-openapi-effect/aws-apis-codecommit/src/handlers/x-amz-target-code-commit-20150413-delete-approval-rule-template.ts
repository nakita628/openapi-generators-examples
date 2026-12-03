import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteApprovalRuleTemplateOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApprovalRuleTemplateNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ApprovalRuleTemplateNameRequiredExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'InvalidApprovalRuleTemplateNameException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidApprovalRuleTemplateNameExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'ApprovalRuleTemplateInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApprovalRuleTemplateInUseExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('CodeCommit_20150413.DeleteApprovalRuleTemplate'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteApprovalRuleTemplateInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
