import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.StopAutomationExecution'),
    }),
  ),
  validator('json', StopAutomationExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
