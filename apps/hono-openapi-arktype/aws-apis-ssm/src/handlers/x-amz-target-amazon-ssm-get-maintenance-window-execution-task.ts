import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  GetMaintenanceWindowExecutionTaskResultSchema,
  GetMaintenanceWindowExecutionTaskRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetMaintenanceWindowExecutionTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask',
  describeRoute({
    operationId: 'GetMaintenanceWindowExecutionTask',
    description:
      'Retrieves the details about a specific task run as part of a maintenance window execution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetMaintenanceWindowExecutionTaskResultSchema) },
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
      'x-amz-target': "'AmazonSSM.GetMaintenanceWindowExecutionTask'",
    }),
  ),
  validator('json', GetMaintenanceWindowExecutionTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
