import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DescribeEventCategoriesResponseSchema,
  DescribeEventCategoriesMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeEventCategoriesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories',
  describeRoute({
    operationId: 'DescribeEventCategories',
    description:
      'Lists categories for all event source types, or, if specified, for a specified source type. You can see a list of the event categories and source types in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeEventCategoriesResponseSchema) },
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
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeEventCategories'),
    }),
  ),
  validator('json', DescribeEventCategoriesMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
