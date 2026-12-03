import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  IdempotentParameterMismatchSchema,
  AutomationDefinitionNotFoundExceptionSchema,
  InvalidAutomationExecutionParametersExceptionSchema,
  AutomationExecutionLimitExceededExceptionSchema,
  AutomationDefinitionVersionNotFoundExceptionSchema,
  StartChangeRequestExecutionResultSchema,
  StartChangeRequestExecutionRequestSchema,
  AutomationDefinitionNotApprovedExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmStartChangeRequestExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StartChangeRequestExecution',
  describeRoute({
    operationId: 'StartChangeRequestExecution',
    description:
      'Creates a change request for Change Manager. The Automation runbooks specified in the change request run only after all required approvals for the change request have been received.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartChangeRequestExecutionResultSchema)),
          },
        },
      },
      '480': {
        description: 'AutomationDefinitionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(AutomationDefinitionNotFoundExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'InvalidAutomationExecutionParametersException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidAutomationExecutionParametersExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'AutomationExecutionLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(AutomationExecutionLimitExceededExceptionSchema),
            ),
          },
        },
      },
      '483': {
        description: 'AutomationDefinitionVersionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(AutomationDefinitionVersionNotFoundExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'IdempotentParameterMismatch',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IdempotentParameterMismatchSchema)),
          },
        },
      },
      '485': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '486': {
        description: 'AutomationDefinitionNotApprovedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(AutomationDefinitionNotApprovedExceptionSchema),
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
        'x-amz-target': Schema.Literal('AmazonSSM.StartChangeRequestExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartChangeRequestExecutionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
