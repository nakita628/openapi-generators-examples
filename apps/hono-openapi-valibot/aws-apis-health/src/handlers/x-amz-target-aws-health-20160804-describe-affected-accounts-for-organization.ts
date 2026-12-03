import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
        'x-amz-target': v.literal('AWSHealth_20160804.DescribeAffectedAccountsForOrganization'),
      }),
    ),
    validator('json', DescribeAffectedAccountsForOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
