import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(SendAutomationSignalResultSchema) } },
      },
      '480': {
        description: 'AutomationExecutionNotFoundException',
        content: {
          'application/json': { schema: resolver(AutomationExecutionNotFoundExceptionSchema) },
        },
      },
      '481': {
        description: 'AutomationStepNotFoundException',
        content: {
          'application/json': { schema: resolver(AutomationStepNotFoundExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidAutomationSignalException',
        content: {
          'application/json': { schema: resolver(InvalidAutomationSignalExceptionSchema) },
        },
      },
      '483': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'AmazonSSM.SendAutomationSignal'",
    }),
  ),
  validator('json', SendAutomationSignalRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
