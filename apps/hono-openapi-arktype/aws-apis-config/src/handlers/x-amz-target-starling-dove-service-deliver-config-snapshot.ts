import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(DeliverConfigSnapshotResponseSchema) } },
      },
      '480': {
        description: 'NoSuchDeliveryChannelException',
        content: { 'application/json': { schema: resolver(NoSuchDeliveryChannelExceptionSchema) } },
      },
      '481': {
        description: 'NoAvailableConfigurationRecorderException',
        content: {
          'application/json': { schema: resolver(NoAvailableConfigurationRecorderExceptionSchema) },
        },
      },
      '482': {
        description: 'NoRunningConfigurationRecorderException',
        content: {
          'application/json': { schema: resolver(NoRunningConfigurationRecorderExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeliverConfigSnapshot'",
    }),
  ),
  validator('json', DeliverConfigSnapshotRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
