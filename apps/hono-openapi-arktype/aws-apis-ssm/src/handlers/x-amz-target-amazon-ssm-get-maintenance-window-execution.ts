import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  GetMaintenanceWindowExecutionResultSchema,
  GetMaintenanceWindowExecutionRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetMaintenanceWindowExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution',
  describeRoute({
    operationId: 'GetMaintenanceWindowExecution',
    description: 'Retrieves details about a specific a maintenance window execution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetMaintenanceWindowExecutionResultSchema) },
        },
      },
      '480': {
        description: 'DoesNotExistException',
        content: { 'application/json': { schema: resolver(DoesNotExistExceptionSchema) } },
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
      'x-amz-target': "'AmazonSSM.GetMaintenanceWindowExecution'",
    }),
  ),
  validator('json', GetMaintenanceWindowExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
