import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
        'x-amz-target': v.literal('AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations'),
      }),
    ),
    validator('json', DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
