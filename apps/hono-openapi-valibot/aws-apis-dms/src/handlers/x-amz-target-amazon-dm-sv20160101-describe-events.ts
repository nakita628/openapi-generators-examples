import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DescribeEventsResponseSchema, DescribeEventsMessageSchema } from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeEventsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEvents',
  describeRoute({
    operationId: 'DescribeEvents',
    description:
      ' Lists events for a given source identifier and source type. You can also specify a start and end time. For more information on DMS events, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeEventsResponseSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() }))),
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
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeEvents'),
    }),
  ),
  validator('json', DescribeEventsMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
