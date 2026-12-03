import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetApprovalRuleTemplateOutputSchema)),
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
        description: 'ApprovalRuleTemplateDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ApprovalRuleTemplateDoesNotExistExceptionSchema),
            ),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.GetApprovalRuleTemplate'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetApprovalRuleTemplateInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
