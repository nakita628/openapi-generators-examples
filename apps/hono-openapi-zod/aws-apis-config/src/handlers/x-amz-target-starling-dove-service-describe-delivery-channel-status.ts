import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DescribeDeliveryChannelStatus'),
    }),
  ),
  validator('json', DescribeDeliveryChannelStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
