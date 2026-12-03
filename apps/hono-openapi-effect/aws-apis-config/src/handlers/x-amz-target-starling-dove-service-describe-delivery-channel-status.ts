import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeDeliveryChannelStatusResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'NoSuchDeliveryChannelException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchDeliveryChannelExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('StarlingDoveService.DescribeDeliveryChannelStatus'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeDeliveryChannelStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
