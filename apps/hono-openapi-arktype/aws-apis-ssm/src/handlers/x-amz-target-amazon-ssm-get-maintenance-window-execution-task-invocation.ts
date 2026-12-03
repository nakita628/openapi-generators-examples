import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  GetMaintenanceWindowExecutionTaskInvocationResultSchema,
  GetMaintenanceWindowExecutionTaskInvocationRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetMaintenanceWindowExecutionTaskInvocationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation',
    describeRoute({
      operationId: 'GetMaintenanceWindowExecutionTaskInvocation',
      description: 'Retrieves information about a specific task running on a specific target.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetMaintenanceWindowExecutionTaskInvocationResultSchema),
            },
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
        'x-amz-target': "'AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation'",
      }),
    ),
    validator('json', GetMaintenanceWindowExecutionTaskInvocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
