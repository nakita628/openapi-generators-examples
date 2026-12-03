import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnsupportedLocaleSchema,
  DescribeEventDetailsResponseSchema,
  DescribeEventDetailsRequestSchema,
} from '../components'

export const xAmzTargetAwsHealth20160804DescribeEventDetailsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails',
  describeRoute({
    operationId: 'DescribeEventDetails',
    description:
      '<p>Returns detailed information about one or more specified events. Information includes standard event data (Amazon Web Services Region, service, and so on, as returned by <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a>), a detailed event description, and possible additional metadata that depends upon the nature of the event. Affected entities are not included. To retrieve the entities, use the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntities.html">DescribeAffectedEntities</a> operation.</p> <p>If a specified event can\'t be retrieved, an error message is returned for that event.</p> <note> <p>This operation supports resource-level permissions. You can use this operation to allow or deny access to specific Health events. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/security_iam_id-based-policy-examples.html#resource-action-based-conditions">Resource- and action-based conditions</a> in the <i>Health User Guide</i>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeEventDetailsResponseSchema) } },
      },
      '480': {
        description: 'UnsupportedLocale',
        content: { 'application/json': { schema: resolver(UnsupportedLocaleSchema) } },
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
      'x-amz-target': z.literal('AWSHealth_20160804.DescribeEventDetails'),
    }),
  ),
  validator('json', DescribeEventDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
