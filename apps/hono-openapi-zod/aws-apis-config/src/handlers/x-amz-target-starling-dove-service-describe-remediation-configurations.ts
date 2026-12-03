import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DescribeRemediationConfigurationsResponseSchema,
  DescribeRemediationConfigurationsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations',
    describeRoute({
      operationId: 'DescribeRemediationConfigurations',
      description: 'Returns the details of one or more remediation configurations.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeRemediationConfigurationsResponseSchema),
            },
          },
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
        'x-amz-target': z.literal('StarlingDoveService.DescribeRemediationConfigurations'),
      }),
    ),
    validator('json', DescribeRemediationConfigurationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
