import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidTargetSchema,
  IdempotentParameterMismatchSchema,
  StartAutomationExecutionResultSchema,
  StartAutomationExecutionRequestSchema,
  AutomationDefinitionNotFoundExceptionSchema,
  InvalidAutomationExecutionParametersExceptionSchema,
  AutomationExecutionLimitExceededExceptionSchema,
  AutomationDefinitionVersionNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmStartAutomationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StartAutomationExecution',
  describeRoute({
    operationId: 'StartAutomationExecution',
    description: 'Initiates execution of an Automation runbook.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartAutomationExecutionResultSchema)),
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
        description: 'InvalidTarget',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidTargetSchema)) },
        },
      },
      '486': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.StartAutomationExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartAutomationExecutionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
