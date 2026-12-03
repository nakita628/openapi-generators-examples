import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  DescribeMaintenanceWindowsForTargetResultSchema,
  DescribeMaintenanceWindowsForTargetRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowsForTargetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget',
  describeRoute({
    operationId: 'DescribeMaintenanceWindowsForTarget',
    description:
      'Retrieves information about the maintenance window targets or tasks that a managed node is associated with.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeMaintenanceWindowsForTargetResultSchema) },
        },
      },
      '480': {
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
      'x-amz-target': z.literal('AmazonSSM.DescribeMaintenanceWindowsForTarget'),
    }),
  ),
  validator('json', DescribeMaintenanceWindowsForTargetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
