import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  AutomationExecutionNotFoundExceptionSchema,
  SendAutomationSignalResultSchema,
  SendAutomationSignalRequestSchema,
  AutomationStepNotFoundExceptionSchema,
  InvalidAutomationSignalExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmSendAutomationSignalHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.SendAutomationSignal',
  describeRoute({
    operationId: 'SendAutomationSignal',
    description:
      'Sends a signal to an Automation execution to change the current behavior or status of the execution. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SendAutomationSignalResultSchema)),
          },
        },
      },
      '480': {
        description: 'AutomationExecutionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AutomationExecutionNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'AutomationStepNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AutomationStepNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidAutomationSignalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidAutomationSignalExceptionSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Schema.Literal('AmazonSSM.SendAutomationSignal'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SendAutomationSignalRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
