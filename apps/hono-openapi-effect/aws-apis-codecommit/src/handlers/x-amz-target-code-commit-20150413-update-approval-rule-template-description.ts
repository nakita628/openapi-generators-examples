import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateApprovalRuleTemplateDescriptionOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidApprovalRuleTemplateNameException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidApprovalRuleTemplateNameExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'ApprovalRuleTemplateNameRequiredException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApprovalRuleTemplateNameRequiredExceptionSchema),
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
        '483': {
          description: 'InvalidApprovalRuleTemplateDescriptionException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidApprovalRuleTemplateDescriptionExceptionSchema),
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
          'x-amz-target': Schema.Literal(
            'CodeCommit_20150413.UpdateApprovalRuleTemplateDescription',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateApprovalRuleTemplateDescriptionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
