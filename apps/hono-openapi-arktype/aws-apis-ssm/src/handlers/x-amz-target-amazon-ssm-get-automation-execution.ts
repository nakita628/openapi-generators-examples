import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  AutomationExecutionNotFoundExceptionSchema,
  GetAutomationExecutionResultSchema,
  GetAutomationExecutionRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetAutomationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetAutomationExecution',
  describeRoute({
    operationId: 'GetAutomationExecution',
    description: 'Get detailed information about a particular Automation execution.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetAutomationExecutionResultSchema) } },
      },
      '480': {
        description: 'AutomationExecutionNotFoundException',
        content: {
          'application/json': { schema: resolver(AutomationExecutionNotFoundExceptionSchema) },
        },
      },
      '481': {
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
      'x-amz-target': "'AmazonSSM.GetAutomationExecution'",
    }),
  ),
  validator('json', GetAutomationExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
