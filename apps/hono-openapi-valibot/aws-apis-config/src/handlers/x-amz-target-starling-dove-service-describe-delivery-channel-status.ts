import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NoSuchDeliveryChannelExceptionSchema,
  DescribeDeliveryChannelStatusResponseSchema,
  DescribeDeliveryChannelStatusRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus',
  describeRoute({
    operationId: 'DescribeDeliveryChannelStatus',
    description:
      '<p>Returns the current status of the specified delivery channel. If a delivery channel is not specified, this action returns the current status of all delivery channels associated with the account.</p> <note> <p>Currently, you can specify only one delivery channel per region in your account.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeDeliveryChannelStatusResponseSchema) },
        },
      },
      '480': {
        description: 'NoSuchDeliveryChannelException',
        content: { 'application/json': { schema: resolver(NoSuchDeliveryChannelExceptionSchema) } },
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
      'x-amz-target': v.literal('StarlingDoveService.DescribeDeliveryChannelStatus'),
    }),
  ),
  validator('json', DescribeDeliveryChannelStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
