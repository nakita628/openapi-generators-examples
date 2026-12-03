import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DescribeAffectedAccountsForOrganizationResponseSchema,
  DescribeAffectedAccountsForOrganizationRequestSchema,
  InvalidPaginationTokenSchema,
} from '../components'

export const xAmzTargetAwsHealth20160804DescribeAffectedAccountsForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization',
    describeRoute({
      operationId: 'DescribeAffectedAccountsForOrganization',
      description:
        '<p>Returns a list of accounts in the organization from Organizations that are affected by the provided event. For more information about the different types of Health events, see <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a>. </p> <p>Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EnableHealthServiceAccessForOrganization.html">EnableHealthServiceAccessForOrganization</a> operation from your organization\'s management account.</p> <note> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeAffectedAccountsForOrganizationResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidPaginationToken',
          content: { 'application/json': { schema: resolver(InvalidPaginationTokenSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
        'x-amz-target': z.literal('AWSHealth_20160804.DescribeAffectedAccountsForOrganization'),
      }),
    ),
    validator('json', DescribeAffectedAccountsForOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
