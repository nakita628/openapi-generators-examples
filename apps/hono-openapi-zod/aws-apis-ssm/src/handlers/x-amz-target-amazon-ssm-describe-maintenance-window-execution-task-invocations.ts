import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
  DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowExecutionTaskInvocationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
    describeRoute({
      operationId: 'DescribeMaintenanceWindowExecutionTaskInvocations',
      description:
        'Retrieves the individual task executions (one per target) for a particular task run as part of a maintenance window execution.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema),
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
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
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
        'x-amz-target': z.literal('AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations'),
      }),
    ),
    validator('json', DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
