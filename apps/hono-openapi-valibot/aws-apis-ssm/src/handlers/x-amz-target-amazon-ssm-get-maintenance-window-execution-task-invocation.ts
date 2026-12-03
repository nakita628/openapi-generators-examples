import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation'),
      }),
    ),
    validator('json', GetMaintenanceWindowExecutionTaskInvocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
