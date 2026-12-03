import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('StarlingDoveService.DescribeRemediationConfigurations'),
      }),
    ),
    validator('json', DescribeRemediationConfigurationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
