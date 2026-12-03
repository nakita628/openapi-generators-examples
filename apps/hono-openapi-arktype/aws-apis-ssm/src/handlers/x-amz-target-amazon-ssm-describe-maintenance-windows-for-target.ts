import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.DescribeMaintenanceWindowsForTarget'",
    }),
  ),
  validator('json', DescribeMaintenanceWindowsForTargetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
