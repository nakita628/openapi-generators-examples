import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeRemediationConfigurations'",
      }),
    ),
    validator('json', DescribeRemediationConfigurationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
