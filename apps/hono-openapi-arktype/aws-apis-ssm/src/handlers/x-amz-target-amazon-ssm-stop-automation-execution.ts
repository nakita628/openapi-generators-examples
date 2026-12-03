import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  AutomationExecutionNotFoundExceptionSchema,
  StopAutomationExecutionResultSchema,
  StopAutomationExecutionRequestSchema,
  InvalidAutomationStatusUpdateExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmStopAutomationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StopAutomationExecution',
  describeRoute({
    operationId: 'StopAutomationExecution',
    description: 'Stop an Automation that is currently running.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopAutomationExecutionResultSchema) } },
      },
      '480': {
        description: 'AutomationExecutionNotFoundException',
        content: {
          'application/json': { schema: resolver(AutomationExecutionNotFoundExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidAutomationStatusUpdateException',
        content: {
          'application/json': { schema: resolver(InvalidAutomationStatusUpdateExceptionSchema) },
        },
      },
      '482': {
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
      'x-amz-target': "'AmazonSSM.StopAutomationExecution'",
    }),
  ),
  validator('json', StopAutomationExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
