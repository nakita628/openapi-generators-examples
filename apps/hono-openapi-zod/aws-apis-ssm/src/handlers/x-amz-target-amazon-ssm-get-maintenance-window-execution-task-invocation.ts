import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation'),
      }),
    ),
    validator('json', GetMaintenanceWindowExecutionTaskInvocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
