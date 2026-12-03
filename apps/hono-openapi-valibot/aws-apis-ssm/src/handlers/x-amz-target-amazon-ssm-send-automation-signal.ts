import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.SendAutomationSignal'),
    }),
  ),
  validator('json', SendAutomationSignalRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
