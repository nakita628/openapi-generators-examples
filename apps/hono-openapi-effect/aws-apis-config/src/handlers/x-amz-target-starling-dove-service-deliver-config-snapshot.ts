import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NoAvailableConfigurationRecorderExceptionSchema,
  NoSuchDeliveryChannelExceptionSchema,
  NoRunningConfigurationRecorderExceptionSchema,
  DeliverConfigSnapshotResponseSchema,
  DeliverConfigSnapshotRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeliverConfigSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot',
  describeRoute({
    operationId: 'DeliverConfigSnapshot',
    description:
      '<p>Schedules delivery of a configuration snapshot to the Amazon S3 bucket in the specified delivery channel. After the delivery has started, Config sends the following notifications using an Amazon SNS topic that you have specified.</p> <ul> <li> <p>Notification of the start of the delivery.</p> </li> <li> <p>Notification of the completion of the delivery, if the delivery was successfully completed.</p> </li> <li> <p>Notification of delivery failure, if the delivery failed.</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeliverConfigSnapshotResponseSchema)),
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
      '481': {
        description: 'NoAvailableConfigurationRecorderException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoAvailableConfigurationRecorderExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'NoRunningConfigurationRecorderException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoRunningConfigurationRecorderExceptionSchema),
            ),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.DeliverConfigSnapshot'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeliverConfigSnapshotRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
