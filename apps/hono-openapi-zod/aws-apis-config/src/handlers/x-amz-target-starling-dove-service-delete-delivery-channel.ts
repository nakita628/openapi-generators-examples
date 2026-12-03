import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DeleteDeliveryChannelRequestSchema,
  NoSuchDeliveryChannelExceptionSchema,
  LastDeliveryChannelDeleteFailedExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteDeliveryChannelHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel',
  describeRoute({
    operationId: 'DeleteDeliveryChannel',
    description:
      '<p>Deletes the delivery channel.</p> <p>Before you can delete the delivery channel, you must stop the configuration recorder by using the <a>StopConfigurationRecorder</a> action.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'NoSuchDeliveryChannelException',
        content: { 'application/json': { schema: resolver(NoSuchDeliveryChannelExceptionSchema) } },
      },
      '481': {
        description: 'LastDeliveryChannelDeleteFailedException',
        content: {
          'application/json': { schema: resolver(LastDeliveryChannelDeleteFailedExceptionSchema) },
        },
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
      'x-amz-target': z.literal('StarlingDoveService.DeleteDeliveryChannel'),
    }),
  ),
  validator('json', DeleteDeliveryChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
