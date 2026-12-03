import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.StopAutomationExecution'),
    }),
  ),
  validator('json', StopAutomationExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
