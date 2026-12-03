import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.SendAutomationSignal'),
    }),
  ),
  validator('json', SendAutomationSignalRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
