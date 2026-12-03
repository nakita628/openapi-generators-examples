import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DescribeAccountAttributesResponseSchema,
  DescribeAccountAttributesMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeAccountAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes',
  describeRoute({
    operationId: 'DescribeAccountAttributes',
    description:
      "<p>Lists all of the DMS attributes for a customer account. These attributes include DMS quotas for the account and a unique account identifier in a particular DMS region. DMS quotas include a list of resource quotas supported by the account, such as the number of replication instances allowed. The description for each resource quota, includes the quota name, current usage toward that quota, and the quota's maximum value. DMS uses the unique account identifier to name each artifact used by DMS in the given region.</p> <p>This command does not take any parameters.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeAccountAttributesResponseSchema) },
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
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeAccountAttributes'),
    }),
  ),
  validator('json', DescribeAccountAttributesMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
